import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Mail, FileSpreadsheet } from 'lucide-react';
import { Button } from './ui/button';

const ConnectedApps = ({ connections, onConnect }) => {
  const apps = [
    {
      id: 'linkedin',
      name: 'LinkedIn',
      icon: Linkedin,
      color: 'bg-blue-600'
    },
    {
      id: 'gmail',
      name: 'Gmail', 
      icon: Mail,
      color: 'bg-red-500'
    },
    {
      id: 'googlesheets',
      name: 'Googlesheets',
      icon: FileSpreadsheet,
      color: 'bg-green-600'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
    >
      <div className="text-center mb-8">
        <p className="text-gray-500 text-sm font-normal">
          Autoass AI works better when you connect your apps!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {apps.map((app, index) => (
          <motion.div
            key={app.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 * index }}
            whileHover={{ scale: 1.02 }}
            className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200"
          >
            <div className="flex flex-col items-center text-center">
              <div className={`w-12 h-12 ${app.color} rounded-xl flex items-center justify-center mb-4`}>
                <app.icon className="w-6 h-6 text-white" />
              </div>
              
              <h3 className="text-gray-900 font-medium text-base mb-4">{app.name}</h3>
              
              {connections[app.id] ? (
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-green-600 text-sm font-medium">Connected</span>
                </div>
              ) : (
                <Button
                  onClick={() => onConnect(app.id)}
                  className="w-full bg-gray-900 hover:bg-gray-800 text-white rounded-full h-10 text-sm font-medium"
                  size="sm"
                >
                  <span className="text-white text-sm mr-1">+</span>
                  Connect
                </Button>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-8">
        <Button
          variant="ghost"
          className="text-gray-600 hover:text-gray-900 border border-gray-300 hover:border-gray-400 rounded-full px-6 py-2 text-sm font-medium bg-white hover:bg-gray-50"
          onClick={() => console.log('View All Integrations clicked')}
        >
          View All Integrations →
        </Button>
      </div>
    </motion.div>
  );
};

export default ConnectedApps;
