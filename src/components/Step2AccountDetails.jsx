import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import React from 'react';

const Step2AccountDetails = ({ formData, updateFormData, errors }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">Account Details</h2>
      
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
          Email Address
        </label>
        <input
          type="email"
          id="email"
          value={formData.email}
          onChange={(e) => updateFormData('email', e.target.value)}
          className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
            errors.email ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Enter your email address"
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-600">{errors.email}</p>
        )}
      </div>

      <div className="relative">
        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
          Password
        </label>
        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            id="password"
            value={formData.password}
            onChange={(e) => updateFormData('password', e.target.value)}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all pr-12 ${
              errors.password ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="********"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
        {errors.password && (
          <p className="mt-1 text-sm text-red-600">{errors.password}</p>
        )}
      </div>

      <div className="relative">
        <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
          Confirm Password
        </label>
        <div className="relative">
          <input
            type={showConfirmPassword ? 'text' : 'password'}
            id="confirmPassword"
            value={formData.confirmPassword}
            onChange={(e) => updateFormData('confirmPassword', e.target.value)}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all pr-12 ${
              errors.confirmPassword ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="********"
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
          >
            {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
        {errors.confirmPassword && (
          <p className="mt-1 text-sm text-red-600">{errors.confirmPassword}</p>
        )}
      </div>

      {formData.password && (
        <div className="mt-2">
          <p className="text-sm text-gray-600 mb-1">Password strength:</p>
          <div className="flex gap-1">
            {[1, 2, 3].map((level) => {
              const hasLowercase = /[a-z]/.test(formData.password);
              const hasUppercase = /[A-Z]/.test(formData.password);
              const hasNumber = /\d/.test(formData.password);
              const hasSpecial = /[!@#$%^&*]/.test(formData.password);
              const isLongEnough = formData.password.length >= 8;
              
              let isActive = false;
              if (level === 1) {
                isActive = isLongEnough;
              } else if (level === 2) {
                isActive = isLongEnough && (hasLowercase || hasUppercase);
              } else if (level === 3) {
                isActive = isLongEnough && hasLowercase && hasUppercase && (hasNumber || hasSpecial);
              }

              return (
                <div
                  key={level}
                  className={`h-2 flex-1 rounded-full transition-colors ${
                    isActive ? 'bg-green-500' : 'bg-gray-200'
                  }`}
                />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default Step2AccountDetails;