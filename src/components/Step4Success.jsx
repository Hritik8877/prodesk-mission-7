import { CheckCircle, PartyPopper } from 'lucide-react';
import React from 'react';

const Step4Success = () => {
  return (
    <div className="text-center py-12 space-y-6">
      <div className="flex justify-center">
        <div className="relative">
          <CheckCircle className="text-green-500" size={80} />
          <PartyPopper className="text-yellow-500 absolute -top-4 -right-4" size={32} />
        </div>
      </div>
      
      <h2 className="text-3xl font-bold text-gray-900">Registration Complete!</h2>
      
      <p className="text-gray-600 max-w-md mx-auto">
        Thank you for registering! Your account has been successfully created. 
        You can now log in with your credentials.
      </p>

      <div className="bg-green-50 border border-green-200 rounded-lg p-4 max-w-md mx-auto">
        <p className="text-sm text-green-800">
          A confirmation email has been sent to your registered email address.
        </p>
      </div>

      <button
        onClick={() => window.location.reload()}
        className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
      >
        Start Over
      </button>
    </div>
  );
};

export default Step4Success;