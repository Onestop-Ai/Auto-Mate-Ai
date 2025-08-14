import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Plus, Play, Settings, MoreHorizontal, Filter, Search } from 'lucide-react';

const AutomationsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const statsCards = [
    {
      title: 'Total Automations',
      value: '0',
      subtitle: 'Across all integrations',
      bgColor: 'bg-white'
    },
    {
      title: 'Active Automations',
      value: '0',
      subtitle: 'Currently running',
      bgColor: 'bg-white'
    },
    {
      title: 'Success Rate',
      value: 'N/A',
      subtitle: 'Average across all automations',
      bgColor: 'bg-white'
    }
  ];

  const recommendedAutomations = [
    {
      id: 1,
      title: 'Slack Notification on Gmail',
      description: 'Get notified in Slack when you receive important emails',
      category: 'Communication',
      apps: ['📧', '💬'],
      popularity: 'Popular'
    },
    {
      id: 2,
      title: 'Google Sheets to Notion',
      description: 'Sync your spreadsheet data to Notion databases automatically',
      category: 'Productivity',
      apps: ['📊', '📝'],
      popularity: 'Trending'
    },
    {
      id: 3,
      title: 'Calendar Event Reminders',
      description: 'Send SMS reminders before important calendar events',
      category: 'Scheduling',
      apps: ['📅', '📱'],
      popularity: 'New'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 overflow-y-auto">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-gray-900">Recommended Automations</h1>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="bg-white border-gray-300 text-gray-700 hover:bg-gray-50">
              <Play className="w-4 h-4 mr-2" />
              Automation runs →
            </Button>
            <Button className="bg-black text-white hover:bg-gray-800">
              <Plus className="w-4 h-4 mr-2" />
              Create Automation
            </Button>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {statsCards.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className={`${stat.bgColor} border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow`}>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-gray-500">{stat.subtitle}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Your Automations Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Settings className="w-5 h-5 text-gray-600" />
              <h2 className="text-xl font-semibold text-gray-900">Your Automations</h2>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search automations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none bg-white"
                />
              </div>
              <Button variant="outline" size="sm" className="bg-white border-gray-300 text-gray-700 hover:bg-gray-50">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </div>
          </div>

          {/* Empty State */}
          <Card className="bg-white border border-gray-200 p-12 text-center">
            <div className="max-w-md mx-auto space-y-4">
              <div className="w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center">
                <Plus className="w-8 h-8 text-gray-400" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-medium text-gray-900">No automations yet</h3>
                <p className="text-gray-500 text-sm">
                  Create your first automation to streamline your workflow
                </p>
              </div>
              <Button className="bg-black text-white hover:bg-gray-800">
                <Plus className="w-4 h-4 mr-2" />
                Create Your First Automation
              </Button>
            </div>
          </Card>
        </div>

        {/* Recommended Automations Section */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">Recommended for You</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendedAutomations.map((automation, index) => (
              <motion.div
                key={automation.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.3 }}
              >
                <Card className="bg-white border border-gray-200 p-6 hover:shadow-md transition-all duration-200 cursor-pointer group">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        {automation.apps.map((app, idx) => (
                          <span key={idx} className="text-2xl">{app}</span>
                        ))}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          automation.popularity === 'Popular' ? 'bg-blue-100 text-blue-700' :
                          automation.popularity === 'Trending' ? 'bg-green-100 text-green-700' :
                          'bg-purple-100 text-purple-700'
                        }`}>
                          {automation.popularity}
                        </span>
                        <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <h3 className="font-semibold text-gray-900 group-hover:text-black transition-colors">
                        {automation.title}
                      </h3>
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {automation.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                      <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">
                        {automation.category}
                      </span>
                      <Button 
                        size="sm" 
                        className="bg-black text-white hover:bg-gray-800 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        Use Template
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Browse All Templates */}
        <div className="text-center py-8">
          <Button variant="outline" className="bg-white border-gray-300 text-gray-700 hover:bg-gray-50">
            Browse All Automation Templates
          </Button>
        </div>

        {/* Footer Notice */}
        <div className="text-center py-4 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            Autoass AI can make mistakes. Please check for accuracy.{' '}
            <button className="text-black hover:underline font-medium">See terms</button>
            {' • '}
            <button className="text-black hover:underline font-medium">Privacy policy</button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AutomationsPage;
