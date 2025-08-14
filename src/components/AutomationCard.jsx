import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from './ui/card';

const AutomationCard = ({ icon: Icon, title, description, color = "text-blue-500" }) => {
  const handleCardClick = () => {
    console.log(`Clicked automation card: ${title}`);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className="cursor-pointer"
    >
      <Card 
        className="bg-white border-gray-200 hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md"
        onClick={handleCardClick}
      >
        <CardContent className="p-5">
          <div className="flex items-start space-x-3">
            <div className={`p-2.5 rounded-lg bg-gray-50 ${color} flex-shrink-0`}>
              <Icon className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 leading-5 line-clamp-2">
                {title}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default AutomationCard;
