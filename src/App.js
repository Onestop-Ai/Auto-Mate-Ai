import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Mail, FileSpreadsheet } from 'lucide-react';
import LandingPage from './components/LandingPage';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import AutomationCard from './components/AutomationCard';
import ChatBox from './components/ChatBox';
import ConnectedApps from './components/ConnectedApps';
import IntegrationsPage from './components/IntegrationsPage';
import AutomationsPage from './components/AutomationsPage';
import TemplatesPage from './components/TemplatesPage';
import PricingPage from './components/PricingPage';
import AccountPage from './components/AccountPage';
import AgentSettingsPage from './components/AgentSettingsPage';
import CreateTeamModal from './components/CreateTeamModal';

// User configuration
const userName = "Harsha";

// Automation tasks data
const automationTasks = [
  {
    icon: Linkedin,
    title: "Search on LinkedIn about Autoass AI and make me a summary with what you found.",
    description: "Automated LinkedIn research and summarization for business intelligence.",
    color: "text-blue-400"
  },
  {
    icon: Mail,
    title: "Check all my emails from today in Gmail. Star emails from my top-tier clients in Gmail, archive all...",
    description: "Smart email management with client prioritization and automated organization.",
    color: "text-red-400"
  },
  {
    icon: FileSpreadsheet,
    title: "Generate a Google Sheets document titled \"Payments\".",
    description: "Create and organize financial tracking documents automatically.",
    color: "text-green-400"
  }
];

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [showCreateTeamModal, setShowCreateTeamModal] = useState(false);
  const [connections, setConnections] = useState({
    linkedin: true, // LinkedIn is already connected as shown in screenshot
    gmail: false,
    googlesheets: false
  });

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage('dashboard'); // Reset to dashboard on logout
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  const handleConnect = (appId) => {
    setConnections(prev => ({
      ...prev,
      [appId]: true
    }));
    console.log(`Connected to ${appId}`);
  };

  // Show landing page if not logged in
  if (!isLoggedIn) {
    return <LandingPage onLogin={handleLogin} />;
  }

  // Show dashboard if logged in
  return (
    <div className="flex h-screen bg-white overflow-hidden">
      {/* Sidebar */}
      <Sidebar 
        isCollapsed={isCollapsed} 
        setIsCollapsed={setIsCollapsed} 
        onLogout={handleLogout}
        currentPage={currentPage}
        onNavigate={handleNavigate}
        setShowCreateTeamModal={setShowCreateTeamModal}
      />
      
      {/* Create Team Modal */}
      <CreateTeamModal 
        isOpen={showCreateTeamModal}
        onClose={() => setShowCreateTeamModal(false)}
      />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {currentPage === 'integrations' ? (
          <IntegrationsPage />
        ) : currentPage === 'automations' ? (
          <AutomationsPage />
        ) : currentPage === 'templates' ? (
          <TemplatesPage />
        ) : currentPage === 'pricing' ? (
          <PricingPage />
        ) : currentPage === 'account' ? (
          <AccountPage />
        ) : currentPage === 'settings' ? (
          <AgentSettingsPage />
        ) : (
          <>
            <main className="flex-1 overflow-y-auto">
              <div className="min-h-full px-8 py-12 md:px-16 md:py-16">
                
                {/* Header */}
                <Header userName={userName} />
                
                {/* Automation Cards */}
                <motion.div 
                  className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12 max-w-6xl mx-auto"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  {automationTasks.map((task, index) => (
                    <AutomationCard
                      key={index}
                      icon={task.icon}
                      title={task.title}
                      description={task.description}
                      color={task.color}
                    />
                  ))}
                </motion.div>
                
                {/* Chat Box */}
                <ChatBox />
                
                {/* Connected Apps */}
                <ConnectedApps 
                  connections={connections} 
                  onConnect={handleConnect} 
                />
                
              </div>
            </main>
            
            {/* Footer */}
            <motion.footer 
              className="p-6 border-t border-gray-100 bg-white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <p className="text-center text-xs text-gray-400 font-normal">
                Autoass AI can make mistakes. Please check for accuracy.{' '}
                <button className="text-gray-600 hover:text-gray-900 underline bg-transparent border-0 cursor-pointer font-medium">
                  See terms
                </button>{' '}
                •{' '}
                <button className="text-gray-600 hover:text-gray-900 underline bg-transparent border-0 cursor-pointer font-medium">
                  Privacy policy
                </button>
              </p>
            </motion.footer>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
