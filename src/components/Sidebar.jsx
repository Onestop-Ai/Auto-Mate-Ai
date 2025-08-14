import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Home, 
  Settings, 
  Puzzle, 
  FileText, 
  DollarSign, 
  User, 
  Cog,
  LogOut,
  Triangle,
  Menu,
  Plus,
  ChevronDown
} from 'lucide-react';
import { cn } from '../lib/utils';

const sidebarItems = [
  { icon: Home, label: 'Home', page: 'dashboard' },
  { icon: Puzzle, label: 'Integrations', page: 'integrations' },
  { icon: Settings, label: 'Automations', page: 'automations' },
  { icon: FileText, label: 'Templates', page: 'templates' },
  { icon: DollarSign, label: 'Pricing', page: 'pricing' },
  { icon: User, label: 'Account', page: 'account' },
  { icon: Cog, label: 'Agent Settings', page: 'settings' },
];

const Sidebar = ({ isCollapsed, setIsCollapsed, onLogout, currentPage, onNavigate, setShowCreateTeamModal }) => {
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  
  const handleItemClick = (item) => {
    if (item.page) {
      onNavigate(item.page);
    }
  };

  return (
    <motion.div 
      className={cn(
        "flex flex-col h-full bg-gray-50 border-r border-gray-200 transition-all duration-300",
        isCollapsed ? "w-16" : "w-64"
      )}
      initial={false}
      animate={{ width: isCollapsed ? 64 : 256 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        {!isCollapsed && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
              <Triangle className="w-4 h-4 text-white fill-white" />
            </div>
            <motion.span 
              className="text-xl font-semibold text-gray-900 tracking-tight"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              Autoass
            </motion.span>
          </div>
        )}
        
        {!isCollapsed && (
          <motion.button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="ml-auto p-2 bg-gray-400 bg-opacity-50 hover:bg-gray-500 hover:bg-opacity-60 rounded-lg transition-all duration-200 group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Menu className="w-4 h-4 text-gray-700 group-hover:text-gray-800" />
          </motion.button>
        )}
        
        {isCollapsed && (
          <motion.button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="mx-auto p-2 bg-gray-400 bg-opacity-50 hover:bg-gray-500 hover:bg-opacity-60 rounded-lg transition-all duration-200 group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Menu className="w-4 h-4 text-gray-700 group-hover:text-gray-800" />
          </motion.button>
        )}
      </div>

      {/* Navigation Items */}
      {!isCollapsed && (
        <motion.nav 
          className="flex-1 p-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <ul className="space-y-1">
            {sidebarItems.map((item, index) => (
              <motion.li 
                key={item.label}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <button
                  onClick={() => handleItemClick(item)}
                  className={cn(
                    "w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-left transition-colors",
                    currentPage === item.page 
                      ? "bg-gray-200 text-gray-900 font-medium" 
                      : "text-gray-700 hover:bg-gray-200 hover:text-gray-900 font-normal"
                  )}
                >
                  <item.icon className="w-5 h-5 flex-shrink-0" />
                  <motion.span 
                    className="font-medium"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {item.label}
                  </motion.span>
                </button>
              </motion.li>
            ))}
          </ul>
        </motion.nav>
      )}

      {/* Profile Section */}
      {!isCollapsed && (
        <motion.div 
          className="p-2 border-t border-gray-200"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Create New Team Button */}
          <motion.button
            onClick={() => setShowCreateTeamModal(true)}
            className="w-full flex items-center justify-center gap-2 p-3 mb-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Plus className="w-4 h-4" />
            <span className="text-sm font-medium">Create New Team</span>
          </motion.button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowProfileDropdown(!showProfileDropdown)}
              className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-gray-600" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm font-medium text-gray-900">Harsha Parsiha</p>
                <p className="text-xs text-gray-500">Personal</p>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-500" />
            </button>

            {/* Profile Dropdown Menu */}
            {showProfileDropdown && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-full left-0 right-0 mb-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50"
              >
                <div className="p-2">
                  <button
                    onClick={() => {
                      setShowProfileDropdown(false);
                      onNavigate('account');
                    }}
                    className="w-full flex items-center gap-2 p-2 text-left rounded hover:bg-gray-50 transition-colors"
                  >
                    <User className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-700">Profile Settings</span>
                  </button>
                  <button
                    onClick={() => {
                      setShowProfileDropdown(false);
                      setShowCreateTeamModal(true);
                    }}
                    className="w-full flex items-center gap-2 p-2 text-left rounded hover:bg-gray-50 transition-colors"
                  >
                    <Plus className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-700">Create Team</span>
                  </button>
                  <div className="border-t border-gray-200 my-1"></div>
                  <button
                    onClick={() => {
                      setShowProfileDropdown(false);
                      onLogout();
                    }}
                    className="w-full flex items-center gap-2 p-2 text-left rounded hover:bg-red-50 text-red-600 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="text-sm">Logout</span>
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Sidebar;
