import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call for registration
    setTimeout(() => {
      setIsSubmitting(false);
      navigate('/login'); // Redirect to login on successful registration
    }, 1500);
  };

  return (
    <div className="flex-grow flex items-center justify-center bg-white py-24 px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-serif text-black mb-4 tracking-wide">Create Account</h1>
          <p className="text-sm tracking-widest uppercase text-gray-500">Join our community</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-8">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium tracking-widest uppercase text-gray-800 mb-2">
                First Name
              </label>
              <input 
                type="text" 
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full bg-transparent border-b border-gray-300 py-3 text-sm focus:outline-none focus:border-black transition-colors"
                placeholder="First"
              />
            </div>
            <div>
              <label className="block text-xs font-medium tracking-widest uppercase text-gray-800 mb-2">
                Last Name
              </label>
              <input 
                type="text" 
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full bg-transparent border-b border-gray-300 py-3 text-sm focus:outline-none focus:border-black transition-colors"
                placeholder="Last"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium tracking-widest uppercase text-gray-800 mb-2">
              Email Address
            </label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent border-b border-gray-300 py-3 text-sm focus:outline-none focus:border-black transition-colors"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block text-xs font-medium tracking-widest uppercase text-gray-800 mb-2">
              Password
            </label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent border-b border-gray-300 py-3 text-sm focus:outline-none focus:border-black transition-colors"
              placeholder="Create a password"
            />
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full bg-black text-white text-xs font-medium tracking-widest uppercase py-4 mt-8 hover:bg-gray-800 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex justify-center items-center"
          >
            {isSubmitting ? (
              <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            ) : (
              'Create Account'
            )}
          </button>
        </form>

        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            Already have an account?{' '}
            <Link to="/login" className="text-black font-medium hover:underline transition-colors">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
