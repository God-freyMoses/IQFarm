import React, { useState } from 'react';
import { Eye, EyeOff, LogIn, User, Mail, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ENDPOINTS } from '../config/api';

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsAnimating(true);
    setError('');

    try {
      const response = await axios.post(ENDPOINTS.AUTH_LOGIN, formData);
      if (response.data?.success) {
        localStorage.setItem('iqfarm_token', response.data.token);
        localStorage.setItem('iqfarm_user', JSON.stringify(response.data.user));
        navigate('/');
        return;
      }
      setError(response.data?.message || 'Login failed');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to sign in right now');
    } finally {
      setIsAnimating(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface px-4">
      <div className="w-full max-w-md">
        <div className={`bg-white rounded-lg shadow-xl overflow-hidden transform transition-all duration-500 ${isAnimating ? 'scale-95 opacity-80' : 'scale-100'}`}>
          <div className="bg-primary p-6 text-center">
            <div className="flex justify-center mb-3">
              <div className="bg-primary-container rounded-full p-3 shadow-lg">
                <User size={30} className="text-primary" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-on-primary">Welcome Back</h2>
            <p className="text-surface-bright mt-1">Login to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {error && <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>}

            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-on-surface">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail size={18} className="text-primary-container" />
                </div>
                <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="pl-10 w-full px-4 py-2 border border-outline-variant rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300" placeholder="your@email.com" required />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-medium text-on-surface">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock size={18} className="text-primary-container" />
                </div>
                <input type={showPassword ? 'text' : 'password'} id="password" name="password" value={formData.password} onChange={handleChange} className="pl-10 w-full px-4 py-2 border border-outline-variant rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300" placeholder="••••••••" required />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                  <button type="button" onClick={() => setShowPassword((prev) => !prev)} className="text-primary-container hover:text-on-surface focus:outline-none">
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            </div>

            <button type="submit" className={`w-full flex justify-center items-center py-2 px-4 border border-transparent rounded-md shadow-sm text-white font-medium bg-primary hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all duration-300 ${isAnimating ? 'animate-pulse' : ''}`} disabled={isAnimating}>
              {isAnimating ? (
                <span className="flex items-center"><svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>Logging in...</span>
              ) : (
                <span className="flex items-center"><LogIn size={18} className="mr-2" />Login</span>
              )}
            </button>

            <div className="text-center mt-4">
              <p className="text-sm text-on-surface">Don't have an account? <a href="/RegisterPage" className="text-primary font-medium hover:text-on-primary transition-colors duration-300">Register now</a></p>
            </div>
          </form>

          <div className="px-6 py-4 bg-surface border-t border-surface-container text-center text-xs text-on-surface-variant/70">&copy; 2026 IQFarm. All rights reserved.</div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;