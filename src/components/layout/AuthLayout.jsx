import React from 'react';
import { Outlet } from 'react-router-dom';
import { GiWheat } from 'react-icons/gi';
import LanguageSwitcher from '../common/LanguageSwitcher';

const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-gradient-earth flex flex-col">
      {/* Header */}
      <div className="w-full py-4 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-primary-600 rounded-xl flex items-center justify-center shadow-lg">
              <GiWheat className="text-white" size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">FarmTrack</h1>
              <p className="text-sm text-gray-600">Agriculture Management</p>
            </div>
          </div>
          
          <LanguageSwitcher />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </div>

      {/* Footer */}
      <div className="w-full py-6 text-center">
        <p className="text-sm text-gray-600">
          © 2024 FarmTrack. Made for Sri Lankan farmers.
        </p>
      </div>
    </div>
  );
};

export default AuthLayout;