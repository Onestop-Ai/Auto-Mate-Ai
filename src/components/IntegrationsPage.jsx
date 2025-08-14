import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  X, 
  ChevronDown,
  Settings,
  Plus,
  Info
} from 'lucide-react';

const IntegrationsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  // Active integrations data
  const activeIntegrations = [
    {
      id: 1,
      name: 'LinkedIn',
      type: 'OAUTH2',
      status: 'Connected',
      icon: '🔗',
      color: 'bg-blue-500'
    }
  ];

  // Available integrations data
  const availableIntegrations = [
    {
      id: 1,
      name: 'Gmail',
      description: 'Send and receive emails, manage your inbox automatically',
      icon: '📧',
      color: 'bg-red-500',
      category: 'Communication'
    },
    {
      id: 2,
      name: 'Slack',
      description: 'Send messages, create channels, and manage workspace',
      icon: '💬',
      color: 'bg-purple-500',
      category: 'Communication'
    },
    {
      id: 3,
      name: 'Google Drive',
      description: 'Upload, download, and manage files in your Google Drive',
      icon: '📁',
      color: 'bg-green-500',
      category: 'Productivity'
    },
    {
      id: 4,
      name: 'Notion',
      description: 'Create pages, databases, and manage your workspace',
      icon: '📝',
      color: 'bg-gray-700',
      category: 'Productivity'
    },
    {
      id: 5,
      name: 'Trello',
      description: 'Create cards, boards, and manage your projects',
      icon: '📋',
      color: 'bg-blue-600',
      category: 'Productivity'
    },
    {
      id: 6,
      name: 'Discord',
      description: 'Send messages, create channels, and manage servers',
      icon: '🎮',
      color: 'bg-indigo-500',
      category: 'Communication'
    },
    {
      id: 7,
      name: 'Salesforce',
      description: 'Manage leads, opportunities, and customer relationships',
      icon: '☁️',
      color: 'bg-blue-400',
      category: 'CRM'
    },
    {
      id: 8,
      name: 'HubSpot',
      description: 'Track leads, manage contacts, and automate marketing',
      icon: '🎯',
      color: 'bg-orange-500',
      category: 'CRM'
    }
  ];

  const filteredIntegrations = availableIntegrations.filter(integration =>
    integration.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    integration.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex-1 bg-gray-50 min-h-screen overflow-y-auto">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Integrations</h1>
          </div>
          <div className="flex items-center space-x-3">
            {/* Sort Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowSortDropdown(!showSortDropdown)}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 transition-colors"
              >
                <span className="text-sm font-medium text-gray-700">Sort by</span>
                <ChevronDown className="w-4 h-4 text-gray-500" />
              </button>
              
              {showSortDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-lg z-10"
                >
                  {['Name', 'Category', 'Recently Added'].map((option) => (
                    <button
                      key={option}
                      onClick={() => {
                        setShowSortDropdown(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg"
                    >
                      {option}
                    </button>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Reset Button */}
            <button className="flex items-center space-x-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-900 transition-colors">
              <X className="w-4 h-4" />
              <span className="text-sm font-medium">Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-6 py-4 bg-white border-b border-gray-200">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search integrations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          />
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6">
        {/* Composio Partnership Notice */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 flex items-start space-x-3">
          <Info className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-blue-800">
            We have partnered with Composio to provide you safe and reliable connections with your favorite apps.
          </p>
        </div>

        {/* Active Integrations */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <h2 className="text-lg font-semibold text-gray-900">Active Integrations</h2>
          </div>

          {activeIntegrations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeIntegrations.map((integration) => (
                <motion.div
                  key={integration.id}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 ${integration.color} rounded-lg flex items-center justify-center text-white font-semibold`}>
                        {integration.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{integration.name}</h3>
                        <span className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded">
                          {integration.type}
                        </span>
                      </div>
                    </div>
                    <Settings className="w-4 h-4 text-gray-400 hover:text-gray-600 cursor-pointer" />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-green-600 font-medium">{integration.status}</span>
                    </div>
                    <button className="text-sm text-red-600 hover:text-red-700 font-medium">
                      Remove
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
              <p className="text-gray-500">No active integrations</p>
            </div>
          )}
        </div>

        {/* Available Integrations */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
            <h2 className="text-lg font-semibold text-gray-900">Available Integrations</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredIntegrations.map((integration) => (
              <motion.div
                key={integration.id}
                whileHover={{ scale: 1.02 }}
                className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-all cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 ${integration.color} rounded-lg flex items-center justify-center text-white font-semibold`}>
                      {integration.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {integration.name}
                      </h3>
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {integration.category}
                      </span>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white hover:bg-blue-600 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Plus className="w-4 h-4" />
                  </motion.button>
                </div>
                
                <p className="text-sm text-gray-600 leading-relaxed">
                  {integration.description}
                </p>
              </motion.div>
            ))}
          </div>

          {filteredIntegrations.length === 0 && searchTerm && (
            <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
              <p className="text-gray-500">No integrations found matching "{searchTerm}"</p>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-gray-200 bg-white">
        <p className="text-xs text-gray-500 text-center">
          Autoass can make mistakes. Please check for accuracy. 
          <button className="text-blue-600 hover:underline ml-1 bg-transparent border-none cursor-pointer">See terms</button> • 
          <button className="text-blue-600 hover:underline ml-1 bg-transparent border-none cursor-pointer">Privacy policy</button>
        </p>
      </div>
    </div>
  );
};

export default IntegrationsPage;
