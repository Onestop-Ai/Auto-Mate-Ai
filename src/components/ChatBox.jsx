import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

const ChatBox = () => {
  const [message, setMessage] = useState('');

  const handleBuildAutomation = () => {
    console.log('Build automation clicked');
  };

  const handleSendMessage = () => {
    if (message.trim()) {
      console.log('Sending message:', message);
      setMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <motion.div 
      className="mb-12"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center space-x-2 mb-4">
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              onClick={handleBuildAutomation}
              className="flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-700 border-0 text-sm px-4 py-2 font-medium"
              size="sm"
            >
              <Settings className="w-4 h-4" />
              <span>Build an automation</span>
            </Button>
          </motion.div>
        </div>
        
        <div className="relative">
          <Input
            type="text"
            placeholder="How can I help?"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            className="w-full h-14 pl-5 pr-14 bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-500 rounded-xl text-base font-normal focus:ring-2 focus:ring-gray-900 focus:border-transparent focus:bg-white transition-all duration-200"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSendMessage}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 p-2.5 bg-gray-900 hover:bg-gray-800 rounded-full transition-colors"
          >
            <Send className="w-4 h-4 text-white" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ChatBox;
