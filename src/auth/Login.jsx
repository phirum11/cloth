import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call for login
    setTimeout(() => {
      setIsSubmitting(false);
      navigate('/');
    }, 1500);
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const response = await fetch('http://localhost:5000/api/auth/google', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ credential: credentialResponse.credential }),
      });
      const data = await response.json();
      if (response.ok) {
        login(data.token, data);
        navigate('/');
      } else {
        console.error('Google login error:', data.message);
      }
    } catch (error) {
      console.error('Network error during Google login:', error);
    }
  };

  return (
    <div className="flex-grow flex items-center justify-center bg-white dark:bg-[#121212] py-24 px-6 transition-colors duration-300">
      <div className="w-full max-w-md">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-serif text-black dark:text-white mb-4 tracking-wide transition-colors">Welcome Back</h1>
          <p className="text-sm tracking-widest uppercase text-gray-500">Sign in to your account</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-8">
          <div>
            <label className="block text-xs font-medium tracking-widest uppercase text-gray-800 dark:text-gray-300 mb-2">
              Email Address
            </label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent border-b border-gray-300 dark:border-gray-700 py-3 text-sm text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block text-xs font-medium tracking-widest uppercase text-gray-800 dark:text-gray-300 mb-2 flex justify-between">
              <span>Password</span>
              <a href="#" className="text-gray-400 hover:text-black transition-colors">Forgot?</a>
            </label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent border-b border-gray-300 dark:border-gray-700 py-3 text-sm text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors"
              placeholder="Enter your password"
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
              'Sign In'
            )}
          </button>
        </form>

        <div className="mt-8 relative flex items-center justify-center">
          <span className="absolute bg-white dark:bg-[#121212] px-4 text-xs font-medium tracking-widest text-gray-500 uppercase transition-colors">Or</span>
          <div className="w-full border-t border-gray-200 dark:border-gray-700"></div>
        </div>

        <div className="mt-8 flex justify-center">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => {
              console.log('Google Login Failed');
            }}
          />
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            Don't have an account?{' '}
            <Link to="/register" className="text-black dark:text-white font-medium hover:underline transition-colors">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
