import { CheckCircle, User, Mail, Lock, Calendar } from 'lucide-react';
import React from 'react';

const Step3Review = ({ formData }) => {
  const formatDate = (dateString) => {
    if (!dateString) return 'Not provided';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const maskPassword = (password) => {
    if (!password) return '';
    return '•'.repeat(password.length);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 mb-6">
        <CheckCircle className="text-green-500" size={24} />
        <h2 className="text-2xl font-semibold text-gray-900">Review Your Information</h2>
      </div>

      <div className="bg-gray-50 rounded-xl p-6 space-y-4">
        <div className="flex items-start space-x-3">
          <User className="text-blue-500 mt-1" size={20} />
          <div className="flex-1">
            <h3 className="text-sm font-medium text-gray-500">Personal Information</h3>
            <div className="mt-2 grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-400">First Name</p>
                <p className="text-gray-900 font-medium">{formData.firstName || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Last Name</p>
                <p className="text-gray-900 font-medium">{formData.lastName || 'Not provided'}</p>
              </div>
              <div className="col-span-2">
                <p className="text-xs text-gray-400">Date of Birth</p>
                <p className="text-gray-900 font-medium">{formatDate(formData.dateOfBirth)}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 my-4"></div>

        <div className="flex items-start space-x-3">
          <Mail className="text-blue-500 mt-1" size={20} />
          <div className="flex-1">
            <h3 className="text-sm font-medium text-gray-500">Account Details</h3>
            <div className="mt-2 space-y-2">
              <div>
                <p className="text-xs text-gray-400">Email</p>
                <p className="text-gray-900 font-medium">{formData.email || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Password</p>
                <p className="text-gray-900 font-medium font-mono">
                  {maskPassword(formData.password)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-800">
          Please review your information carefully before submitting. You can go back to make changes if needed.
        </p>
      </div>
    </div>
  );
};

export default Step3Review;