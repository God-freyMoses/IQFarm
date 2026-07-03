import React, { useState } from 'react';
import { Eye, EyeOff, UserPlus, User, Mail, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ENDPOINTS } from '../config/api';

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ full_name: '', email: '', password: '', confirmPassword: '', agreeToTerms: false });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsAnimating(true);
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setIsAnimating(false);
      return;
    }

    if (!formData.agreeToTerms) {
      setError('You must accept the terms and conditions');
      setIsAnimating(false);
      return;
    }

    try {
      const response = await axios.post(ENDPOINTS.AUTH_REGISTER, {
        full_name: formData.full_name,
        email: formData.email,
        password: formData.password,
      });

      if (response.data?.success) {
        localStorage.setItem('iqfarm_token', response.data.token);
        localStorage.setItem('iqfarm_user', JSON.stringify(response.data.user));
        navigate('/LoginPage');
        return;
      }
      setError(response.data?.message || 'Registration failed');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to create your account');
    } finally {
      setIsAnimating(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface py-12 px-4">
      <div className="w-full max-w-md">
        <div className={`bg-white rounded-lg shadow-xl overflow-hidden transform transition-all duration-500 ${isAnimating ? 'scale-95 opacity-80' : 'scale-100'}`}>
          <div className="bg-primary p-6 text-center">
            <div className="flex justify-center mb-3">
              <div className="bg-primary-container rounded-full p-3 shadow-lg">
                <UserPlus size={30} className="text-primary" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-primary-container">Create Account</h2>
            <p className="text-surface-bright/80 mt-1">Join IQFarm today</p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {error && <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>}

            <div className="space-y-2">
              <label htmlFor="full_name" className="block text-sm font-medium text-on-surface">Full Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><User size={18} className="text-primary-container" /></div>
                <input type="text" id="full_name" name="full_name" value={formData.full_name} onChange={handleChange} className="pl-10 w-full px-4 py-2 border border-outline-variant rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300" placeholder="John Doe" required />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-on-surface">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Mail size={18} className="text-primary-container" /></div>
                <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="pl-10 w-full px-4 py-2 border border-outline-variant rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300" placeholder="your@email.com" required />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-medium text-on-surface">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Lock size={18} className="text-primary-container" /></div>
                <input type={showPassword ? 'text' : 'password'} id="password" name="password" value={formData.password} onChange={handleChange} className="pl-10 w-full px-4 py-2 border border-outline-variant rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300" placeholder="••••••••" required />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center"><button type="button" onClick={() => setShowPassword((prev) => !prev)} className="text-primary-container hover:text-on-surface focus:outline-none">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-on-surface">Confirm Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Lock size={18} className="text-primary-container" /></div>
                <input type={showConfirmPassword ? 'text' : 'password'} id="confirmPassword" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} className="pl-10 w-full px-4 py-2 border border-outline-variant rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300" placeholder="••••••••" required />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center"><button type="button" onClick={() => setShowConfirmPassword((prev) => !prev)} className="text-primary-container hover:text-on-surface focus:outline-none">{showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex items-center h-5"><input id="agreeToTerms" name="agreeToTerms" type="checkbox" checked={formData.agreeToTerms} onChange={handleChange} className="h-4 w-4 text-primary focus:ring-primary border-outline-variant rounded" required /></div>
              <div className="ml-3 text-sm"><label htmlFor="agreeToTerms" className="text-on-surface">I agree to the <a href="#terms" className="text-primary font-medium hover:text-primary-container">Terms of Service</a> and <a href="#privacy" className="text-primary font-medium hover:text-primary-container">Privacy Policy</a></label></div>
            </div>

            <button type="submit" className={`w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-white font-medium bg-primary hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all duration-300 ${isAnimating ? 'animate-pulse' : ''}`} disabled={isAnimating}>{isAnimating ? 'Creating account...' : 'Register'}</button>
          </form>

          <div className="px-6 py-4 bg-surface-container border-surface-container text-outline">&copy; 2026 IQFarm. All rights reserved.</div>
        </div>

        <div className="text-center mt-6"><p className="text-sm text-on-surface">Already have an account? <a href="/LoginPage" className="text-primary font-medium hover:text-primary-container transition-colors duration-300">Login here</a></p></div>
      </div>
    </div>
  );
};

export default RegisterPage;