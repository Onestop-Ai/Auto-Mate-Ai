import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Search, Filter, ChevronDown, Zap, Plus, Share, FileText, Calendar, Users, Database, Workflow } from 'lucide-react';

const TemplatesPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAreasDropdown, setShowAreasDropdown] = useState(false);
  const [showAppsDropdown, setShowAppsDropdown] = useState(false);
  const [selectedAreas, setSelectedAreas] = useState([]);
  const [selectedApps, setSelectedApps] = useState([]);

  const automationAreas = [
    'Data entry',
    'Report generation', 
    'Email management',
    'Social media scheduling',
    'Task reminders & scheduling'
  ];

  const apps = [
    { name: 'Zoho', color: 'bg-orange-500' },
    { name: 'Dropbox', color: 'bg-blue-500' },
    { name: 'Apollo', color: 'bg-purple-500' },
    { name: 'Stripe', color: 'bg-indigo-500' },
    { name: 'Gmail', color: 'bg-red-500' },
    { name: 'BambooHR', color: 'bg-green-500' }
  ];

  const automationTemplates = [
    {
      id: 1,
      title: 'Log Interview Notes to Candidate Profile',
      description: 'Find emails in my "Sent" folder from the last 24 hours with the subject containing "[Interview Notes]". For each email, find the corresponding candidate in...',
      category: 'Data entry',
      tags: ['Data entry'],
      integrations: [
        { name: 'Gmail', icon: '📧', color: 'bg-red-500' },
        { name: 'BambooHR', icon: '👥', color: 'bg-green-500' }
      ],
      icon: Zap,
      popular: true
    },
    {
      id: 2,
      title: 'Update Candidate Status from Gmail',
      description: 'Scan my Gmail for emails from the last 24 hours with the label "[Move to Next Stage]". For each email\'s sender, find the candidate in BambooHR and updat...',
      category: 'Task reminders & scheduling',
      tags: ['Task reminders & scheduling'],
      integrations: [
        { name: 'Gmail', icon: '📧', color: 'bg-red-500' },
        { name: 'BambooHR', icon: '👥', color: 'bg-green-500' }
      ],
      icon: Zap,
      popular: false
    },
    {
      id: 3,
      title: 'Sync Customer Data to CRM',
      description: 'Automatically sync new customer information from form submissions to your CRM system and trigger welcome email sequences.',
      category: 'Data entry',
      tags: ['Data entry'],
      integrations: [
        { name: 'Zoho', icon: '📊', color: 'bg-orange-500' },
        { name: 'Gmail', icon: '📧', color: 'bg-red-500' }
      ],
      icon: Database,
      popular: true
    },
    {
      id: 4,
      title: 'Weekly Report Generation',
      description: 'Generate and send weekly performance reports by collecting data from multiple sources and formatting into professional reports.',
      category: 'Report generation',
      tags: ['Report generation'],
      integrations: [
        { name: 'Dropbox', icon: '📁', color: 'bg-blue-500' },
        { name: 'Gmail', icon: '📧', color: 'bg-red-500' }
      ],
      icon: FileText,
      popular: false
    },
    {
      id: 5,
      title: 'Meeting Scheduler & Reminders',
      description: 'Automatically schedule meetings based on availability and send reminder notifications to all participants.',
      category: 'Task reminders & scheduling',
      tags: ['Task reminders & scheduling'],
      integrations: [
        { name: 'Gmail', icon: '📧', color: 'bg-red-500' },
        { name: 'Apollo', icon: '🚀', color: 'bg-purple-500' }
      ],
      icon: Calendar,
      popular: true
    },
    {
      id: 6,
      title: 'Social Media Content Distribution',
      description: 'Distribute content across multiple social media platforms with optimized timing and engagement tracking.',
      category: 'Social media scheduling',
      tags: ['Social media scheduling'],
      integrations: [
        { name: 'Dropbox', icon: '📁', color: 'bg-blue-500' },
        { name: 'Stripe', icon: '💳', color: 'bg-indigo-500' }
      ],
      icon: Users,
      popular: false
    }
  ];

  const toggleArea = (area) => {
    setSelectedAreas(prev => 
      prev.includes(area) 
        ? prev.filter(a => a !== area)
        : [...prev, area]
    );
  };

  const toggleApp = (app) => {
    setSelectedApps(prev => 
      prev.includes(app) 
        ? prev.filter(a => a !== app)
        : [...prev, app]
    );
  };

  const filteredTemplates = automationTemplates.filter(template => {
    const matchesSearch = template.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesAreas = selectedAreas.length === 0 || 
                        selectedAreas.some(area => template.tags.includes(area));
    
    const matchesApps = selectedApps.length === 0 ||
                       selectedApps.some(app => template.integrations.some(integration => integration.name === app));
    
    return matchesSearch && matchesAreas && matchesApps;
  });

  return (
    <div className="min-h-screen bg-gray-50 overflow-y-auto">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <h1 className="text-2xl font-semibold text-gray-900">Automation Templates</h1>
      </div>

      <div className="p-6 space-y-6">
        {/* Search and Filters */}
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
          {/* Search Bar */}
          <div className="relative flex-1 max-w-2xl">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by name, command, apps, schedule, or automation areas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none bg-white text-sm"
            />
          </div>

          {/* Filter Dropdowns */}
          <div className="flex items-center gap-3">
            {/* Automation Areas Filter */}
            <div className="relative">
              <Button
                variant="outline"
                onClick={() => setShowAreasDropdown(!showAreasDropdown)}
                className="bg-white border-gray-300 text-gray-700 hover:bg-gray-50 min-w-[200px] justify-between"
              >
                <div className="flex items-center">
                  <Filter className="w-4 h-4 mr-2" />
                  Automation Areas
                </div>
                <ChevronDown className="w-4 h-4" />
              </Button>

              {showAreasDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute right-0 top-full mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-20 p-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium text-gray-900">Filter by Automation Areas</h3>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedAreas([])}
                        className="text-gray-500 hover:text-gray-700"
                      >
                        Clear all
                      </Button>
                    </div>
                    <p className="text-sm text-gray-600">Choose multiple areas to filter</p>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {automationAreas.map((area) => (
                        <label key={area} className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 p-2 rounded">
                          <input
                            type="checkbox"
                            checked={selectedAreas.includes(area)}
                            onChange={() => toggleArea(area)}
                            className="rounded border-gray-300 text-black focus:ring-black"
                          />
                          <span className="text-sm text-gray-700">{area}</span>
                        </label>
                      ))}
                    </div>
                    <div className="flex justify-end pt-3 border-t border-gray-200">
                      <Button
                        size="sm"
                        onClick={() => setShowAreasDropdown(false)}
                        className="bg-black text-white hover:bg-gray-800"
                      >
                        Apply
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Apps Filter */}
            <div className="relative">
              <Button
                variant="outline"
                onClick={() => setShowAppsDropdown(!showAppsDropdown)}
                className="bg-white border-gray-300 text-gray-700 hover:bg-gray-50 min-w-[150px] justify-between"
              >
                <div className="flex items-center">
                  <Workflow className="w-4 h-4 mr-2" />
                  Apps
                </div>
                <ChevronDown className="w-4 h-4" />
              </Button>

              {showAppsDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute right-0 top-full mt-2 w-72 bg-white border border-gray-200 rounded-lg shadow-lg z-20 p-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium text-gray-900">Filter by Tags</h3>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedApps([])}
                        className="text-gray-500 hover:text-gray-700"
                      >
                        Clear all
                      </Button>
                    </div>
                    <p className="text-sm text-gray-600">Choose multiple tags to filter</p>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {apps.map((app) => (
                        <label key={app.name} className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 p-2 rounded">
                          <input
                            type="checkbox"
                            checked={selectedApps.includes(app.name)}
                            onChange={() => toggleApp(app.name)}
                            className="rounded border-gray-300 text-black focus:ring-black"
                          />
                          <div className={`w-4 h-4 rounded ${app.color}`}></div>
                          <span className="text-sm text-gray-700">{app.name}</span>
                        </label>
                      ))}
                    </div>
                    <div className="flex justify-end pt-3 border-t border-gray-200">
                      <Button
                        size="sm"
                        onClick={() => setShowAppsDropdown(false)}
                        className="bg-black text-white hover:bg-gray-800"
                      >
                        Apply
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* All Automations Section */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">All Automations</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredTemplates.map((template, index) => (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-white border border-gray-200 p-6 hover:shadow-md transition-all duration-200 group h-full flex flex-col">
                  <div className="space-y-4 flex-1">
                    {/* Header with icon */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                          <template.icon className="w-4 h-4 text-gray-600" />
                        </div>
                        {template.popular && (
                          <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-700 rounded-full">
                            Popular
                          </span>
                        )}
                      </div>
                      <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <Share className="w-4 h-4" />
                      </Button>
                    </div>

                    {/* Title and Description */}
                    <div className="space-y-2">
                      <h3 className="font-semibold text-gray-900 group-hover:text-black transition-colors">
                        {template.title}
                      </h3>
                      <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed">
                        {template.description}
                      </p>
                    </div>

                    {/* Category Tag */}
                    <div className="inline-block">
                      <span className="px-3 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded-full">
                        {template.category}
                      </span>
                    </div>

                    {/* Integrations */}
                    <div className="flex items-center gap-2 pt-2">
                      {template.integrations.map((integration, idx) => (
                        <div key={idx} className="flex items-center gap-1">
                          <span className="text-lg">{integration.icon}</span>
                          <span className="text-sm text-gray-600 font-medium">{integration.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="pt-4 border-t border-gray-100 mt-4">
                    <Button className="w-full bg-black text-white hover:bg-gray-800">
                      <Plus className="w-4 h-4 mr-2" />
                      Customize & Import
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredTemplates.length === 0 && (
            <div className="text-center py-12">
              <div className="max-w-md mx-auto space-y-4">
                <div className="w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center">
                  <Search className="w-8 h-8 text-gray-400" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-medium text-gray-900">No templates found</h3>
                  <p className="text-gray-500 text-sm">
                    Try adjusting your search or filter criteria
                  </p>
                </div>
              </div>
            </div>
          )}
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

export default TemplatesPage;
