import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, XCircle, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import axios from 'axios';
import { useCart } from '../../context/CartContext';

const Checkout = () => {
  const { cartItems, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [qrCodeData, setQrCodeData] = useState(null);
  
  // Modal State
  const [showQrModal, setShowQrModal] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [paymentStatus, setPaymentStatus] = useState('pending'); // 'pending', 'success', 'expired'

  const [currentOrderId, setCurrentOrderId] = useState(null);
  const [paymentToken, setPaymentToken] = useState(null);
  const [orderAmountKHR, setOrderAmountKHR] = useState(0);

  const shipping = 15.00;
  const taxes = subtotal * 0.08;
  const total = subtotal + shipping + taxes;

  // Timer countdown
  useEffect(() => {
    let timer;
    if (showQrModal && paymentStatus === 'pending' && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && paymentStatus === 'pending') {
      setPaymentStatus('expired');
    }
    return () => clearInterval(timer);
  }, [showQrModal, paymentStatus, timeLeft]);

  // Poll backend — backend checks with real Bakong API
  useEffect(() => {
    let pollInterval;
    if (showQrModal && paymentStatus === 'pending' && currentOrderId) {
      pollInterval = setInterval(async () => {
        try {
            const response = await axios.get(`http://localhost:5000/api/payment/status/${currentOrderId}`);
            if (response.data.paid && response.data.token) {
                // Backend confirmed payment via Bakong API and gave us a signed token
                setPaymentToken(response.data.token);
                setPaymentStatus('success');
            } else if (response.data.expired) {
                setPaymentStatus('expired');
            }
        } catch (error) {
            console.error("Error polling payment status:", error);
        }
      }, 2000);
    }
    return () => clearInterval(pollInterval);
  }, [showQrModal, paymentStatus, currentOrderId]);

  // On success: send signed token to /confirm endpoint for order fulfillment
  useEffect(() => {
    let redirectTimer;
    if (paymentStatus === 'success' && paymentToken && currentOrderId) {
      const confirmAndRedirect = async () => {
        try {
          await axios.post('http://localhost:5000/api/payment/confirm', {
            orderId: currentOrderId,
            token: paymentToken,
          });
          // Backend verified the signature — order is fulfilled
          clearCart();
          setTimeout(() => {
            setShowQrModal(false);
            navigate('/success');
          }, 2000);
        } catch (error) {
          // Signature didn't match — something is wrong
          console.error('Order confirmation failed:', error);
          setPaymentStatus('expired');
        }
      };
      redirectTimer = setTimeout(confirmAndRedirect, 500);
    }
    return () => clearTimeout(redirectTimer);
  }, [paymentStatus, paymentToken, currentOrderId, clearCart, navigate]);

  const generatePaymentQR = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
        // Send cart items — backend calculates the real total server-side
        const response = await axios.post('http://localhost:5000/api/payment/bakong', {
            cartItems: cartItems.map(item => ({ id: item.id, quantity: item.quantity }))
        });
        
        if (response.data.qrString && response.data.orderId) {
            setQrCodeData(response.data.qrString);
            setCurrentOrderId(response.data.orderId);
            setOrderAmountKHR(response.data.amountKHR);
            setShowQrModal(true);
            setTimeLeft(60);
            setPaymentStatus('pending');
        }
    } catch (error) {
        console.error("Failed to generate payment QR:", error);
        alert(error.response?.data?.error || "Failed to generate payment QR. Please try again.");
    } finally {
        setIsProcessing(false);
    }
  };

  if (cartItems.length === 0 && !isProcessing && paymentStatus !== 'success') {
      return (
          <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
              <h2 className="text-2xl font-serif text-black dark:text-white mb-4 transition-colors">Your bag is empty</h2>
              <p className="text-sm text-gray-500 mb-8">You cannot proceed to checkout with an empty bag.</p>
              <Link to="/products" className="bg-black text-white px-8 py-3 text-xs font-medium tracking-widest uppercase hover:bg-gray-800 transition-colors">
                  Continue Shopping
              </Link>
          </div>
      );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20 min-h-screen relative">
      <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
        
        {/* Left Side: Forms */}
        <div className="lg:w-3/5">
          <h1 className="text-3xl font-serif text-black dark:text-white mb-12 transition-colors">Checkout</h1>
          
          <form onSubmit={generatePaymentQR} className="space-y-12">
            
            {/* Contact Info */}
            <section>
                <h2 className="text-sm font-medium tracking-widest uppercase mb-6">1. Contact Information</h2>
                <div className="space-y-4">
                    <input 
                        type="tel" 
                    placeholder="Phone Number (e.g., 012 345 678)" 
                    className="w-full border border-gray-300 dark:border-gray-700 bg-transparent text-black dark:text-white p-4 text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors"
                        required
                    />
                </div>
            </section>

            {/* Shipping Address */}
            <section>
                <h2 className="text-sm font-medium tracking-widest uppercase mb-6">2. Shipping Address</h2>
                <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="First Name" required className="w-full border border-gray-300 dark:border-gray-700 bg-transparent text-black dark:text-white p-4 text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors" />
                    <input type="text" placeholder="Last Name" required className="w-full border border-gray-300 dark:border-gray-700 bg-transparent text-black dark:text-white p-4 text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors" />
                    <input type="text" placeholder="Street Address / House No." required className="w-full border border-gray-300 dark:border-gray-700 bg-transparent text-black dark:text-white p-4 text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors col-span-2" />
                    <select required className="w-full border border-gray-300 dark:border-gray-700 bg-transparent text-black dark:text-white p-4 text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors col-span-2 appearance-none cursor-pointer">
                        <option value="" disabled selected>Select Province</option>
                        <option value="Phnom Penh">Phnom Penh</option>
                        <option value="Banteay Meanchey">Banteay Meanchey</option>
                        <option value="Battambang">Battambang</option>
                        <option value="Kampong Cham">Kampong Cham</option>
                        <option value="Kampong Chhnang">Kampong Chhnang</option>
                        <option value="Kampong Speu">Kampong Speu</option>
                        <option value="Kampong Thom">Kampong Thom</option>
                        <option value="Kampot">Kampot</option>
                        <option value="Kandal">Kandal</option>
                        <option value="Kep">Kep</option>
                        <option value="Koh Kong">Koh Kong</option>
                        <option value="Kratie">Kratie</option>
                        <option value="Mondulkiri">Mondulkiri</option>
                        <option value="Oddar Meanchey">Oddar Meanchey</option>
                        <option value="Pailin">Pailin</option>
                        <option value="Preah Sihanouk">Preah Sihanouk</option>
                        <option value="Preah Vihear">Preah Vihear</option>
                        <option value="Prey Veng">Prey Veng</option>
                        <option value="Pursat">Pursat</option>
                        <option value="Ratanakiri">Ratanakiri</option>
                        <option value="Siem Reap">Siem Reap</option>
                        <option value="Stung Treng">Stung Treng</option>
                        <option value="Svay Rieng">Svay Rieng</option>
                        <option value="Takeo">Takeo</option>
                        <option value="Tboung Khmum">Tboung Khmum</option>
                    </select>
                </div>
            </section>

            <button 
                type="submit" 
                disabled={isProcessing}
                className="w-full bg-black text-white py-5 text-xs font-medium tracking-widest uppercase hover:bg-gray-800 transition-colors mt-8 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
                {isProcessing ? 'Generating Secure KHQR...' : 'Pay with KHQR'}
            </button>
            
            <div className="text-center mt-4">
                 <Link to="/cart" className="text-xs text-gray-500 hover:text-black transition-colors tracking-widest uppercase">
                    Return to Cart
                </Link>
            </div>
          </form>
        </div>

        {/* Modal Overlay */}
        {showQrModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                <div className="bg-white rounded-3xl shadow-2xl w-[360px] overflow-hidden flex flex-col relative animate-in fade-in zoom-in duration-300">
                    
                    {/* Close Button */}
                    {paymentStatus !== 'success' && (
                        <button 
                            onClick={() => setShowQrModal(false)} 
                            className="absolute top-4 right-4 text-white/80 hover:text-white z-10 p-1"
                        >
                            <X size={20} />
                        </button>
                    )}

                    {/* Red Header */}
                    <div className="bg-[#E11D48] py-4 flex items-center justify-center relative">
                        <span className="text-white font-bold tracking-widest text-lg">KHQR</span>
                    </div>
                    
                    {/* Modal Body */}
                    <div className="p-8 flex flex-col items-center">
                        {paymentStatus === 'success' ? (
                            <div className="flex flex-col items-center justify-center py-10 animate-in slide-in-from-bottom-4">
                                <CheckCircle2 className="text-green-500 w-20 h-20 mb-6" />
                                <h3 className="text-2xl font-serif text-black">Payment Successful!</h3>
                                <p className="text-sm text-gray-500 mt-2">Redirecting to your receipt...</p>
                            </div>
                        ) : paymentStatus === 'expired' ? (
                            <div className="flex flex-col items-center justify-center py-10 animate-in slide-in-from-bottom-4">
                                <XCircle className="text-red-500 w-20 h-20 mb-6" />
                                <h3 className="text-2xl font-serif text-black">QR Code Expired</h3>
                                <button 
                                    onClick={() => setShowQrModal(false)} 
                                    className="mt-8 bg-black text-white px-8 py-3 text-xs tracking-widest uppercase hover:bg-gray-800"
                                >
                                    Close & Try Again
                                </button>
                            </div>
                        ) : (
                            <div className="w-full flex flex-col items-center animate-in slide-in-from-bottom-4">
                                <div className="w-full text-left mb-6">
                                    <p className="text-xs text-gray-500 mb-1">KHMER STORE</p>
                                    <h2 className="text-4xl font-bold text-black tracking-tight">{orderAmountKHR.toLocaleString()} <span className="text-lg text-gray-500 font-normal">KHR</span></h2>
                                </div>
                                
                                <div className="w-full border-t border-dashed border-gray-300 mb-8"></div>
                                
                                <div className="bg-white p-2 rounded-2xl shadow-sm border border-gray-100 mb-8 relative">
                                    <QRCodeSVG value={qrCodeData} size={220} level="H" includeMargin={true} />
                                    {/* Small Riel Icon in Center of QR */}
                                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                        <div className="bg-black rounded-full w-10 h-10 flex items-center justify-center text-white text-xl shadow-lg border-4 border-white">
                                            ៛
                                        </div>
                                    </div>
                                </div>
                                
                                <p className="text-sm text-gray-500 flex items-center gap-2">
                                    Expires in: <span className={`font-medium ${timeLeft < 15 ? 'text-red-500' : 'text-black'}`}>0:{timeLeft.toString().padStart(2, '0')}</span>
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        )}

        {/* Right Side: Order Summary */}
        <div className="lg:w-2/5">
            <div className="bg-gray-50 dark:bg-[#1e1e1e] p-8 sticky top-8 transition-colors">
            <h2 className="text-lg font-serif text-black dark:text-white mb-8 transition-colors">Order Details</h2>
            
            <div className="space-y-6 mb-8 border-b border-gray-200 dark:border-gray-700 pb-8">
                {cartItems.map((item, index) => (
                    <div key={index} className="flex gap-4">
                        <div className="relative">
                            <img src={item.image} alt={item.name} className="w-16 h-20 object-cover bg-gray-100 dark:bg-gray-900" />
                            <span className="absolute -top-2 -right-2 bg-gray-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                                {item.quantity}
                            </span>
                        </div>
                        <div className="flex-1">
                            <p className="text-sm font-serif text-black dark:text-white">{item.name}</p>
                            <p className="text-xs text-gray-500 mt-1">{item.color} / {item.size}</p>
                        </div>
                        <div className="text-sm tracking-wider">
                            ${(item.price * item.quantity).toFixed(2)}
                        </div>
                    </div>
                ))}
            </div>

            <div className="space-y-4 text-sm mb-8 border-b border-gray-200 dark:border-gray-700 pb-8">
                <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span>${shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                    <span>Estimated Tax</span>
                    <span>${taxes.toFixed(2)}</span>
                </div>
            </div>

            <div className="flex justify-between items-center">
                <span className="text-base font-medium tracking-widest uppercase">Total</span>
                <span className="text-xl tracking-wider">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Checkout;
