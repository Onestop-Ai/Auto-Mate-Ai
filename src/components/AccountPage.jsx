import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { User, CreditCard, Monitor, ChevronDown, Check } from 'lucide-react';

const AccountPage = () => {
  const [activeTab, setActiveTab] = useState('personal');
  const [formData, setFormData] = useState({
    firstName: 'Harsha',
    lastName: 'Parsiha',
    city: '',
    country: 'India'
  });
  const [avatar, setAvatar] = useState(null);

  const tabs = [
    {
      id: 'personal',
      label: 'Personal details',
      icon: User,
      active: true
    },
    {
      id: 'billing',
      label: 'Billing & Subscription',
      icon: CreditCard,
      active: false
    },
    {
      id: 'devices',
      label: 'Devices & sessions',
      icon: Monitor,
      active: false
    }
  ];

  const countries = [
    'India', 'United States', 'United Kingdom', 'Canada', 'Australia',
    'Germany', 'France', 'Japan', 'Singapore', 'Brazil'
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAvatarUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setAvatar(file);
    }
  };

  const renderPersonalDetails = () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">My Details</h2>
        
        <div className="space-y-6">
          {/* Avatar Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-4">Avatar</label>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center overflow-hidden">
                {avatar ? (
                  <img 
                    src={URL.createObjectURL(avatar)} 
                    alt="Avatar" 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="w-8 h-8 text-gray-400" />
                )}
              </div>
              <div className="flex-1">
                <label className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <Button
                    variant="outline"
                    className="bg-gray-800 text-white border-gray-800 hover:bg-gray-700"
                  >
                    CHOOSE FILE
                  </Button>
                </label>
                <span className="ml-3 text-sm text-gray-500">
                  {avatar ? avatar.name : 'No file chosen'}
                </span>
              </div>
            </div>
          </div>

          {/* Name Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                First name
              </label>
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none bg-white"
                placeholder="Enter your first name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Last name
              </label>
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none bg-white"
                placeholder="Enter your last name"
              />
            </div>
          </div>

          {/* Location Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your city
              </label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => handleInputChange('city', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none bg-white"
                placeholder="Enter your city"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your country
              </label>
              <div className="relative">
                <select
                  value={formData.country}
                  onChange={(e) => handleInputChange('country', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none bg-white appearance-none cursor-pointer"
                >
                  {countries.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="pt-6">
            <Button className="bg-black text-white hover:bg-gray-800">
              Save Changes
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderBillingSubscription = () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Billing & Subscription</h2>
        
        <div className="space-y-6">
          <Card className="bg-white border border-gray-200 p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Current Plan</h3>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                  Trial
                </span>
              </div>
              <p className="text-gray-600">7 days remaining in your trial period</p>
              <Button className="bg-black text-white hover:bg-gray-800">
                Upgrade Plan
              </Button>
            </div>
          </Card>

          <Card className="bg-white border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Method</h3>
            <p className="text-gray-600 mb-4">No payment method added</p>
            <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50">
              Add Payment Method
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );

  const renderDevicesSessions = () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Devices & Sessions</h2>
        
        <div className="space-y-6">
          <Card className="bg-white border border-gray-200 p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Monitor className="w-5 h-5 text-gray-600" />
                  <div>
                    <h3 className="font-medium text-gray-900">Current Session</h3>
                    <p className="text-sm text-gray-600">Windows • Chrome</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Active now</span>
                </div>
              </div>
              <p className="text-xs text-gray-500">
                Last seen: Today at 2:30 PM
              </p>
            </div>
          </Card>

          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-600">
              If you see any suspicious activity, you can revoke all sessions.
            </p>
            <Button variant="outline" className="border-red-300 text-red-600 hover:bg-red-50">
              Revoke All Sessions
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 overflow-y-auto">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-6">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold text-gray-900">Account Settings</h1>
          <p className="text-gray-600">Manage your personal information and account preferences</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 px-6">
        <nav className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-2 py-4 px-2 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'text-black border-b-2 border-black'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
              {activeTab === tab.id && tab.id === 'personal' && (
                <Check className="w-4 h-4 text-green-500 ml-1" />
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 max-w-4xl mx-auto w-full">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'personal' && renderPersonalDetails()}
          {activeTab === 'billing' && renderBillingSubscription()}
          {activeTab === 'devices' && renderDevicesSessions()}
        </motion.div>
      </div>

      {/* Footer Notice */}
      <div className="bg-white border-t border-gray-200 px-6 py-4">
        <p className="text-xs text-gray-500 text-center">
          Autoass AI can make mistakes. Please check for accuracy.{' '}
          <button className="text-blue-600 hover:underline ml-1 bg-transparent border-none cursor-pointer">See terms</button> • 
          <button className="text-blue-600 hover:underline ml-1 bg-transparent border-none cursor-pointer">Privacy policy</button>
        </p>
      </div>
    </div>
  );
};

export default AccountPage;
