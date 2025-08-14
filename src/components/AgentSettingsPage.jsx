import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Bot, Save, Info } from 'lucide-react';

const AgentSettingsPage = () => {
  const [formData, setFormData] = useState({
    role: '',
    description: 'We are a digital marketing agency working with e-commerce brands, mainly using Shopify, Klaviyo, and Meta Ads. We focus on growth and retention.',
    toneOfVoice: ''
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSaveSettings = () => {
    // Handle save logic here
    console.log('Saving agent settings:', formData);
  };

  return (
    <div className="min-h-screen bg-gray-50 overflow-y-auto">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-6">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold text-gray-900">Agent Settings</h1>
          <p className="text-gray-600">
            Personalize how Autoass acts, writes, and responds based on your identity, preferences, and role in the company.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 max-w-4xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="bg-white border border-gray-200 p-8">
            {/* Agent Configuration Header */}
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                <Bot className="w-5 h-5 text-gray-600" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900">Agent Configuration</h2>
            </div>

            <div className="space-y-8">
              {/* Role Field */}
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-900">
                  Role
                </label>
                <input
                  type="text"
                  value={formData.role}
                  onChange={(e) => handleInputChange('role', e.target.value)}
                  placeholder="e.g., Marketing Manager, Software Developer, CEO"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none bg-white text-gray-900 placeholder-gray-500"
                />
                <p className="text-sm text-gray-600">
                  Define your role or position to help Autoass understand your context and responsibilities.
                </p>
              </div>

              {/* Description Field */}
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-900">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none bg-white text-gray-900 resize-none"
                />
                <p className="text-sm text-gray-600">
                  Provide context about yourself, your expertise, and your work style to help Autoass personalize responses.
                </p>
              </div>

              {/* Tone of Voice Field */}
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-900">
                  Tone of Voice
                </label>
                <input
                  type="text"
                  value={formData.toneOfVoice}
                  onChange={(e) => handleInputChange('toneOfVoice', e.target.value)}
                  placeholder="e.g., Professional but casual, short sentences, no emojis, no fluff."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none bg-white text-gray-900 placeholder-gray-500"
                />
                <p className="text-sm text-gray-600">
                  Specify how you'd like Autoass to communicate - formal, casual, technical, etc.
                </p>
              </div>

              {/* Save Button */}
              <div className="flex justify-end pt-6 border-t border-gray-200">
                <Button 
                  onClick={handleSaveSettings}
                  className="bg-black text-white hover:bg-gray-800 px-8"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Settings
                </Button>
              </div>
            </div>
          </Card>

          {/* Additional Information Card */}
          <Card className="bg-blue-50 border border-blue-200 p-6 mt-6">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="space-y-2">
                <h3 className="font-medium text-blue-900">How Agent Configuration Works</h3>
                <p className="text-sm text-blue-800 leading-relaxed">
                  Your agent configuration helps Autoass understand your professional context and communication preferences. 
                  This information is used to personalize automated responses, emails, and task execution to match your 
                  working style and company culture.
                </p>
                <ul className="text-sm text-blue-800 space-y-1 mt-3">
                  <li>• <strong>Role:</strong> Helps determine appropriate response complexity and terminology</li>
                  <li>• <strong>Description:</strong> Provides business context for more relevant automation</li>
                  <li>• <strong>Tone:</strong> Ensures consistent communication style across all automated interactions</li>
                </ul>
              </div>
            </div>
          </Card>

          {/* Best Practices Card */}
          <Card className="bg-gray-50 border border-gray-200 p-6 mt-6">
            <h3 className="font-medium text-gray-900 mb-3">Best Practices</h3>
            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                <p>Be specific about your role and responsibilities to get more targeted assistance</p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                <p>Include key tools, platforms, and workflows your company uses</p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                <p>Define your preferred communication style to maintain consistency</p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                <p>Update your settings as your role or company processes evolve</p>
              </div>
            </div>
          </Card>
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

export default AgentSettingsPage;
