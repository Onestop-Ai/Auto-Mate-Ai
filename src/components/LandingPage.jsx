import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Triangle, 
  Check, 
  CreditCard, 
  Play, 
  Search, 
  FileText, 
  Send, 
  Building2, 
  Mail, 
  Rocket, 
  Users, 
  Save,
  CheckCircle2,
  TrendingUp,
  MessageCircle,
  UserCheck,
  BarChart3,
  Zap,
  Brain
} from 'lucide-react';
import { Button } from './ui/button';
import AIChatbot from './AIChatbot';

// Animated Text Component for AI Response
const AnimatedText = () => {
  const [currentText, setCurrentText] = useState(0);
  
  const textOptions = [
    "Hey Autoass, write a blog article",
    "Hey Autoass, schedule team meetings", 
    "Hey Autoass, analyze competitor data",
    "Hey Autoass, create sales reports",
    "Hey Autoass, organize my inbox",
    "Hey Autoass, generate marketing content",
    "Hey Autoass, update CRM records",
    "Hey Autoass, send follow-up emails"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % textOptions.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [textOptions.length]);

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        <motion.p
          key={currentText}
          initial={{ opacity: 0, y: 15, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -15, scale: 0.95 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="text-sm font-semibold text-gray-900 relative"
        >
          {textOptions[currentText]}
          <motion.div
            className="absolute -right-1 top-0 w-0.5 h-5 bg-blue-600"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        </motion.p>
      </AnimatePresence>
    </div>
  );
};

// Typewriter Text Component for Summary
const TypewriterText = () => {
  const [currentSummary, setCurrentSummary] = useState(0);
  
  const summaryOptions = [
    "notion summary",
    "meeting notes", 
    "market analysis",
    "performance report",
    "email digest",
    "campaign insights",
    "customer data",
    "project updates"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSummary((prev) => (prev + 1) % summaryOptions.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [summaryOptions.length]);

  return (
    <motion.div
      className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-300 relative"
      key={currentSummary}
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={currentSummary}
          initial={{ opacity: 0, y: 20, rotateX: -90 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          exit={{ opacity: 0, y: -20, rotateX: 90 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className="inline-block"
        >
          {summaryOptions[currentSummary]}
        </motion.span>
      </AnimatePresence>
      <motion.div
        className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-blue-100 to-transparent opacity-30"
        animate={{ x: [-100, 400] }}
        transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
      />
    </motion.div>
  );
};

const LandingPage = ({ onLogin }) => {
  const [automationText, setAutomationText] = useState('');
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [workflowActive, setWorkflowActive] = useState(false);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [emailsSent, setEmailsSent] = useState(0);
  const [activeCategory, setActiveCategory] = useState(0);
  const [progressiveLineWidth, setProgressiveLineWidth] = useState(0);
  const [showCompanies, setShowCompanies] = useState(false);
  const [animationComplete, setAnimationComplete] = useState(false);
  
  const typewriterWords = [
    "Non-Technical People",
    "Busy Entrepreneurs", 
    "Creative Teams",
    "Growing Businesses",
    "Smart Workflows"
  ];

  const categories = [
    { 
      name: "Productivity", 
      icon: TrendingUp,
      companies: [
        { name: "Linear", logo: "L" },
        { name: "Asana", logo: "A" },
        { name: "GitHub", logo: "G" },
        { name: "Jira", logo: "J" },
        { name: "Trello", logo: "T" },
        { name: "Monday", logo: "M" }
      ]
    },
    { 
      name: "Communication", 
      icon: MessageCircle,
      companies: [
        { name: "Slack", logo: "S" },
        { name: "Discord", logo: "D" },
        { name: "Zoom", logo: "Z" },
        { name: "Teams", logo: "T" },
        { name: "Gmail", logo: "G" },
        { name: "Telegram", logo: "T" }
      ]
    },
    { 
      name: "CRM", 
      icon: UserCheck,
      companies: [
        { name: "HubSpot", logo: "H" },
        { name: "Salesforce", logo: "S" },
        { name: "Pipedrive", logo: "P" },
        { name: "Airtable", logo: "A" },
        { name: "Notion", logo: "N" },
        { name: "ClickUp", logo: "C" }
      ]
    },
    { 
      name: "Marketing", 
      icon: BarChart3,
      companies: [
        { name: "Mailchimp", logo: "M" },
        { name: "Zapier", logo: "Z" },
        { name: "Buffer", logo: "B" },
        { name: "Figma", logo: "F" },
        { name: "Canva", logo: "C" },
        { name: "Analytics", logo: "A" }
      ]
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % typewriterWords.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [typewriterWords.length]);

  // Category switching automation
  useEffect(() => {
    if (!animationComplete) {
      // Progressive line animation
      const lineTimer = setTimeout(() => {
        setProgressiveLineWidth(100);
        
        // After line completes, show companies sequentially
        setTimeout(() => {
          setShowCompanies(true);
          setAnimationComplete(true);
        }, 2500);
      }, 1000);
      
      return () => clearTimeout(lineTimer);
    } else {
      // Normal category switching after animation is complete
      const categoryInterval = setInterval(() => {
        setActiveCategory((prev) => (prev + 1) % categories.length);
      }, 5000);
      return () => clearInterval(categoryInterval);
    }
  }, [animationComplete, categories.length]);

  // Workflow automation simulation
  useEffect(() => {
    if (workflowActive) {
      // Reset states
      setCompletedSteps([]);
      setEmailsSent(0);
      
      // Step 1: Searching Latest AI Trends
      const step1Timer = setTimeout(() => {
        setCompletedSteps([0]);
      }, 1500);
      
      // Step 2: Creating Perfect Summaries
      const step2Timer = setTimeout(() => {
        setCompletedSteps([0, 1]);
      }, 3000);
      
      // Step 3: Posting to Right Channel
      const step3Timer = setTimeout(() => {
        setCompletedSteps([0, 1, 2]);
      }, 4500);
      
      // Email sending simulation
      const emailTimer = setTimeout(() => {
        let count = 0;
        const emailInterval = setInterval(() => {
          count++;
          setEmailsSent(count);
          if (count >= 27) {
            clearInterval(emailInterval);
          }
        }, 200);
      }, 3000);
      
      return () => {
        clearTimeout(step1Timer);
        clearTimeout(step2Timer);
        clearTimeout(step3Timer);
        clearTimeout(emailTimer);
      };
    } else {
      setCompletedSteps([]);
      setEmailsSent(0);
    }
  }, [workflowActive]);

  const handleWorkflowToggle = () => {
    setWorkflowActive(!workflowActive);
  };

  const handleAutomateNow = () => {
    console.log('Automate Now clicked');
    onLogin(); // Navigate to dashboard
  };

  const brands = [
    "Notion", "Slack", "Google Meet", "Discord", "Linear", "Jira", 
    "HubSpot", "Mailchimp", "Airtable", "Zapier", "Figma", "GitHub",
    "Trello", "Asana", "Monday", "ClickUp", "Salesforce", "Zoom"
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-950 to-black opacity-60"></div>
      
      {/* Navigation */}
      <motion.nav 
        className="relative z-10 flex items-center justify-between px-6 md:px-12 py-4 md:py-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-7 h-7 bg-white rounded-lg flex items-center justify-center">
            <Triangle className="w-3.5 h-3.5 text-black fill-black" />
          </div>
          <span className="text-lg font-semibold tracking-tight">Autoass</span>
        </div>

        {/* Navigation Links */}
        <div className="hidden lg:flex items-center space-x-8">
          <a href="#pricing" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">
            Pricing
          </a>
          <a href="#integrations" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">
            Integrations
          </a>
          <a href="#affiliate" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">
            Affiliate 30%
          </a>
          <div className="relative group">
            <a href="#resources" className="text-gray-400 hover:text-white transition-colors text-sm font-medium flex items-center">
              Resources
              <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </a>
          </div>
        </div>

        {/* Auth Buttons */}
        <div className="flex items-center space-x-3">
          <Button
            variant="ghost"
            className="text-gray-400 hover:text-white bg-transparent hover:bg-gray-900/50 border-0 text-sm font-medium px-4 py-2"
            onClick={() => console.log('Login clicked')}
          >
            Login
          </Button>
          <Button
            className="bg-white text-black hover:bg-gray-100 font-medium px-5 py-2 text-sm rounded-full transition-all duration-200"
            onClick={handleAutomateNow}
          >
            Start Free Trial
          </Button>
        </div>
      </motion.nav>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 md:px-12 py-8 md:py-16 min-h-[calc(100vh-120px)]">
        
        {/* Hero Section */}
        <motion.div 
          className="text-center max-w-4xl mx-auto mb-12"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] mb-6 tracking-tight">
            Use AI Agents for{' '}
            <span className="relative">
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentWordIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="text-blue-400 inline-block"
                >
                  {typewriterWords[currentWordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>
          <motion.p 
            className="text-base md:text-lg text-gray-400 leading-relaxed max-w-2xl mx-auto font-normal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            AI agents handle your repetitive tasks across 80+ apps so you can<br className="hidden md:block" />
            focus on high-value work. Save 4.7 hours daily.
          </motion.p>
        </motion.div>

        {/* Input Section */}
        <motion.div 
          className="w-full max-w-2xl mx-auto mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="relative">
            <textarea
              value={automationText}
              onChange={(e) => setAutomationText(e.target.value)}
              placeholder="What do you want to automate today?"
              className="w-full h-24 md:h-28 p-5 md:p-6 bg-gray-900/80 backdrop-blur-sm border border-gray-800/50 rounded-2xl text-white placeholder-gray-500 text-base resize-none focus:outline-none focus:ring-1 focus:ring-gray-600 focus:border-gray-600 transition-all duration-300"
            />
          </div>
        </motion.div>

        {/* Features and CTA */}
        <motion.div 
          className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          {/* Features */}
          <div className="flex flex-col md:flex-row items-center space-y-3 md:space-y-0 md:space-x-6">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-gray-800 rounded-full flex items-center justify-center">
                <Check className="w-2.5 h-2.5 text-gray-400" />
              </div>
              <span className="text-gray-500 font-normal text-sm">7 Days Free Trial</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-gray-800 rounded-full flex items-center justify-center">
                <CreditCard className="w-2.5 h-2.5 text-gray-400" />
              </div>
              <span className="text-gray-500 font-normal text-sm">No Payment Method Needed</span>
            </div>
          </div>

          {/* CTA Button */}
          <Button
            onClick={handleAutomateNow}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-2.5 text-sm rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-blue-600/25"
          >
            Automate Now
          </Button>
        </motion.div>
      </div>

      {/* Scrolling Partner Logos */}
      <motion.div 
        className="relative z-10 pb-16 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
      >
        <div className="text-center mb-8">
          <p className="text-gray-600 font-normal text-sm">Working perfectly with:</p>
        </div>
        
        {/* Scrolling container */}
        <div className="relative">
          <div className="flex animate-scroll space-x-12">
            {[...brands, ...brands].map((brand, index) => (
              <div 
                key={`${brand}-${index}`}
                className="flex-shrink-0 flex items-center space-x-2 text-gray-600 font-medium text-sm opacity-60 hover:opacity-80 transition-opacity"
              >
                <div className="w-5 h-5 bg-gray-800 rounded flex items-center justify-center">
                  <span className="text-xs font-semibold text-gray-500">
                    {brand.charAt(0)}
                  </span>
                </div>
                <span className="whitespace-nowrap">{brand}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Curved transition to white section */}
      <div className="relative">
        <svg
          viewBox="0 0 1440 120"
          className="w-full h-24 md:h-32 fill-white"
          preserveAspectRatio="none"
        >
          <path d="M0,0 C480,120 960,120 1440,0 L1440,120 L0,120 Z" />
        </svg>
      </div>

      {/* White section with automation templates */}
      <div className="bg-white text-black relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            
            {/* Left content */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="space-y-6">
                <p className="text-gray-500 font-medium text-sm tracking-wide uppercase">
                  Automation Templates
                </p>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight">
                  Discover pre-built<br />
                  automations
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
                  Type a task → Watch AI agents sprint across LinkedIn, Notion, Gmail, and 80+ tools 
                  to finish it. No coding. No chaos.
                </p>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center px-6 py-3 bg-gray-900 text-white font-medium rounded-full hover:bg-gray-800 transition-all duration-200"
              >
                View all templates
              </motion.button>
            </motion.div>

            {/* Right content - Template cards */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              
              {/* Clean Inbox Template */}
              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                      <span className="text-lg">⚡</span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">Clean Inbox</h3>
                  </div>
                  <button className="px-4 py-2 bg-black text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-colors">
                    View Template
                  </button>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  Check all the emails received in the last 24 hours and move the newsletters and spammy 
                  emails to the bin.
                </p>
                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-1 bg-gray-50 px-3 py-1 rounded-full">
                    <span className="text-xs">📧</span>
                    <span className="text-xs font-medium text-gray-700">Gmail</span>
                  </div>
                </div>
              </div>

              {/* Reddit Analysis Template */}
              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <span className="text-lg">⚡</span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">Analyze Reddit Posts for Keyword</h3>
                  </div>
                  <button className="px-4 py-2 bg-black text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-colors">
                    View Template
                  </button>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  Search on Reddit platform for 10 mentions of '[Keyword]' from past week, collect posts and 
                  user information, and store the data in the database [Notion Database Link].
                </p>
                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-1 bg-orange-50 px-3 py-1 rounded-full">
                    <span className="text-xs">🔍</span>
                    <span className="text-xs font-medium text-orange-700">Reddit</span>
                  </div>
                  <div className="flex items-center space-x-1 bg-gray-50 px-3 py-1 rounded-full">
                    <span className="text-xs">📝</span>
                    <span className="text-xs font-medium text-gray-700">Notion</span>
                  </div>
                </div>
              </div>

              {/* Schedule Template */}
              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                      <span className="text-lg">⚡</span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">Schedule 1:1s</h3>
                  </div>
                  <button className="px-4 py-2 bg-black text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-colors">
                    View Template
                  </button>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  Check my calendar and the calendar of my team members. Then, for each team member, 
                  find the next 30-minute slot that works for both me and them. With each team member, 
                  create a calendar event titled "1:1 Meeting" on different time slots.
                </p>
                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-1 bg-blue-50 px-3 py-1 rounded-full">
                    <span className="text-xs">📅</span>
                    <span className="text-xs font-medium text-blue-700">Google Calendar</span>
                  </div>
                </div>
              </div>

            </motion.div>
          </div>
        </div>
      </div>

      {/* Turn Busywork into Done Work Section */}
      <div className="bg-gray-50 text-black relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
          
          {/* Header */}
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <p className="text-gray-500 font-medium text-sm tracking-wide uppercase mb-4">
              An on-demand automation team — no code
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-6">
              Turn Busywork into Done Work<br />
              Instantly
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
              Autoass isn't another chatbot. It's your complete AI workforce that delivers real results:
            </p>
          </motion.div>

          {/* Workflow Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            
            {/* Left Card - Complete Workflow Automation */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300"
            >
              <div className="space-y-6">
                {/* Header with toggle */}
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Find AI News and Post Them on X</h3>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-500">Automate</span>
                    <motion.button
                      onClick={handleWorkflowToggle}
                      className={`w-12 h-6 rounded-full relative transition-all duration-300 ${
                        workflowActive ? 'bg-blue-500' : 'bg-gray-300'
                      }`}
                      whileTap={{ scale: 0.95 }}
                    >
                      <motion.div
                        className="w-5 h-5 bg-white rounded-full absolute top-0.5 shadow-sm"
                        animate={{
                          x: workflowActive ? 24 : 2
                        }}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      />
                      {workflowActive && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute inset-0 flex items-center justify-center"
                        >
                          <Play className="w-3 h-3 text-white ml-1" />
                        </motion.div>
                      )}
                    </motion.button>
                  </div>
                </div>

                {/* Workflow steps */}
                <div className="space-y-4">
                  <motion.div 
                    className="flex items-center space-x-3"
                    animate={{
                      opacity: workflowActive ? 1 : 0.7
                    }}
                  >
                    <motion.div 
                      className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-500 ${
                        completedSteps.includes(0) 
                          ? 'bg-green-100 border-green-500 border-2' 
                          : workflowActive 
                          ? 'bg-blue-100 border-blue-500 border-2' 
                          : 'bg-gray-100'
                      }`}
                    >
                      {completedSteps.includes(0) ? (
                        <CheckCircle2 className="w-3 h-3 text-green-600" />
                      ) : workflowActive ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        >
                          <Search className="w-3 h-3 text-blue-600" />
                        </motion.div>
                      ) : (
                        <Search className="w-3 h-3 text-gray-400" />
                      )}
                    </motion.div>
                    <span className={`text-sm transition-colors duration-300 ${
                      completedSteps.includes(0) ? 'text-green-700 font-medium' : 'text-gray-700'
                    }`}>
                      Searching Latest AI Trends
                    </span>
                  </motion.div>
                  
                  <motion.div 
                    className="flex items-center space-x-3"
                    animate={{
                      opacity: workflowActive ? 1 : 0.7
                    }}
                  >
                    <motion.div 
                      className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-500 ${
                        completedSteps.includes(1) 
                          ? 'bg-green-100 border-green-500 border-2' 
                          : workflowActive && completedSteps.includes(0)
                          ? 'bg-blue-100 border-blue-500 border-2' 
                          : 'bg-gray-100'
                      }`}
                    >
                      {completedSteps.includes(1) ? (
                        <CheckCircle2 className="w-3 h-3 text-green-600" />
                      ) : workflowActive && completedSteps.includes(0) ? (
                        <motion.div
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 1, repeat: Infinity }}
                        >
                          <FileText className="w-3 h-3 text-blue-600" />
                        </motion.div>
                      ) : (
                        <FileText className="w-3 h-3 text-gray-400" />
                      )}
                    </motion.div>
                    <span className={`text-sm transition-colors duration-300 ${
                      completedSteps.includes(1) ? 'text-green-700 font-medium' : 'text-gray-700'
                    }`}>
                      Creating Perfect Summaries
                    </span>
                  </motion.div>
                  
                  <motion.div 
                    className="flex items-center space-x-3"
                    animate={{
                      opacity: workflowActive ? 1 : 0.7
                    }}
                  >
                    <motion.div 
                      className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-500 ${
                        completedSteps.includes(2) 
                          ? 'bg-green-100 border-green-500 border-2' 
                          : workflowActive && completedSteps.includes(1)
                          ? 'bg-blue-100 border-blue-500 border-2' 
                          : 'bg-gray-200'
                      }`}
                    >
                      {completedSteps.includes(2) ? (
                        <CheckCircle2 className="w-3 h-3 text-green-600" />
                      ) : workflowActive && completedSteps.includes(1) ? (
                        <motion.div
                          animate={{ x: [0, 2, 0] }}
                          transition={{ duration: 0.8, repeat: Infinity }}
                        >
                          <Send className="w-3 h-3 text-blue-600" />
                        </motion.div>
                      ) : (
                        <Send className="w-3 h-3 text-gray-400" />
                      )}
                    </motion.div>
                    <span className={`text-sm transition-colors duration-300 ${
                      completedSteps.includes(2) ? 'text-green-700 font-medium' : workflowActive && completedSteps.includes(1) ? 'text-gray-700' : 'text-gray-400'
                    }`}>
                      Posting to Right Channel
                    </span>
                  </motion.div>
                </div>

                {/* Bottom section */}
                <div className="pt-6 border-t border-gray-100">
                  <h4 className="font-semibold text-gray-900 mb-3">Complete Workflow Automation</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Your AI team transforms scattered manual tasks into seamless automated workflows. No more tab-switching.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Center Card - Unified Digital Workspace */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300"
            >
              <div className="space-y-6">
                {/* App icons */}
                <div className="flex items-center justify-center space-x-6 py-8">
                  <motion.div 
                    className="w-12 h-12 bg-black rounded-2xl flex items-center justify-center"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <div className="w-6 h-6 bg-white rounded"></div>
                  </motion.div>
                  <motion.div 
                    className="w-12 h-12 bg-gray-900 rounded-2xl flex items-center justify-center"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <div className="grid grid-cols-2 gap-1">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                  </motion.div>
                  <motion.div 
                    className="w-12 h-12 bg-gray-900 rounded-2xl flex items-center justify-center"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <span className="text-white font-bold text-lg">N</span>
                  </motion.div>
                  <motion.div 
                    className="w-12 h-12 bg-gray-900 rounded-2xl flex items-center justify-center"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                      <div className="w-3 h-3 bg-gray-900 rounded-full"></div>
                    </div>
                  </motion.div>
                </div>

                {/* Bottom section */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Unified Digital Workspace</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Integrates directly with 80+ tools including Gmail, Slack, Notion, HubSpot - no complex APIs or coding needed.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right Card - Real-time Progress */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300"
            >
              <div className="space-y-6">
                {/* Progress indicator */}
                <div className="flex items-start space-x-3 mb-6">
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center mt-1">
                    <Users className="w-4 h-4 text-gray-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 leading-relaxed">
                      Find $5M+ companies, identify decision-makers, add them to HubSpot, and blast 
                      personalized sales emails that ACTUALLY GET RESPONSES.
                    </p>
                  </div>
                </div>

                {/* Task list */}
                <div className="space-y-4">
                  <motion.div 
                    className="flex items-center space-x-3"
                    animate={{
                      opacity: workflowActive ? 1 : 0.7
                    }}
                  >
                    <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center">
                      <Search className="w-3 h-3 text-gray-600" />
                    </div>
                    <span className="text-sm text-gray-600">Identifying perfect-fit decision-makers...</span>
                  </motion.div>
                  <motion.div 
                    className="flex items-center space-x-3"
                    animate={{
                      opacity: workflowActive ? 1 : 0.7
                    }}
                  >
                    <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center">
                      <Building2 className="w-3 h-3 text-gray-600" />
                    </div>
                    <span className="text-sm text-gray-600">Building your HubSpot goldmine automatically...</span>
                  </motion.div>
                  <motion.div 
                    className="flex items-center space-x-3"
                    animate={{
                      opacity: workflowActive ? 1 : 0.7
                    }}
                  >
                    <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center">
                      <Mail className="w-3 h-3 text-gray-600" />
                    </div>
                    <span className="text-sm text-gray-600">Crafting emails that feel 100% human-written...</span>
                  </motion.div>
                  <motion.div 
                    className="flex items-center space-x-3"
                    animate={{
                      opacity: workflowActive ? 1 : 0.7
                    }}
                  >
                    <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center">
                      <Rocket className="w-3 h-3 text-gray-600" />
                    </div>
                    <span className="text-sm text-gray-600">Sending emails through Gmail...</span>
                  </motion.div>
                </div>

                {/* Email success notification */}
                <AnimatePresence>
                  {emailsSent > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 20, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -20, scale: 0.9 }}
                      className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg border border-blue-200"
                    >
                      <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="w-3 h-3 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-blue-900">
                          We have just sent <span className="font-semibold">{emailsSent} personalized emails</span> to 
                          decision-makers from high-revenue companies via Gmail, incorporating tailored 
                          insights on AI Agents.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Save workflow button */}
                <motion.div 
                  className="flex items-center space-x-3 pt-4"
                  animate={{
                    opacity: completedSteps.length === 3 ? 1 : 0.5
                  }}
                >
                  <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center">
                    <Save className="w-3 h-3 text-gray-600" />
                  </div>
                  <span className="text-sm text-gray-600">Save Workflow</span>
                </motion.div>

                {/* Bottom section */}
                <div className="pt-6 border-t border-gray-100">
                  <h4 className="font-semibold text-gray-900 mb-3">Executes Full Workflows</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Does the work of your entire SDR team in minutes - no training, no turnover, no excuses. 
                    Just consistent pipeline magic day after day!
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>

      {/* Natural Language Interface Section */}
      <div className="bg-white text-black relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
          
          {/* Header */}
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight mb-6 text-black">
              Understands Natural Language
            </h2>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto font-medium">
              Just tell it what you need in plain English — no complex syntax, no coding required. 
              Interprets context, intent, and executes perfectly.
            </p>
          </motion.div>

          {/* Interactive Demo */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            
            {/* Left side - Chat Interface */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {/* Chat messages */}
              <div className="bg-gray-50 rounded-3xl p-8 space-y-6 border border-gray-200">
                
                {/* User message */}
                <div className="text-right">
                  <motion.div 
                    className="inline-block bg-black text-white px-6 py-4 rounded-2xl rounded-tr-md max-w-xs"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <p className="text-sm font-medium">send an email</p>
                  </motion.div>
                </div>

                {/* AI Response with animated text */}
                <div className="text-left">
                  <motion.div 
                    className="inline-block bg-white border border-gray-300 px-6 py-4 rounded-2xl rounded-tl-md max-w-md shadow-sm"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <AnimatedText />
                  </motion.div>
                </div>

                {/* Summary text */}
                <div className="text-center pt-4">
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    viewport={{ once: true }}
                    className="inline-block relative"
                  >
                    <TypewriterText />
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Right side - Features */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              
              {/* Feature cards */}
              <div className="space-y-6">
                
                {/* Smart Context Understanding */}
                <motion.div
                  whileHover={{ scale: 1.02, x: 4 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className="bg-white border border-gray-200 rounded-2xl p-6 cursor-pointer group hover:border-gray-400 hover:shadow-md"
                >
                  <div className="flex items-start space-x-4">
                    <motion.div 
                      className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center mt-1"
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    >
                      <Zap className="w-5 h-5 text-gray-700" />
                    </motion.div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">
                        Smart Context Understanding
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        Interprets your requests with full context awareness, understanding what you really mean beyond just keywords. 
                        Recognizes intent, relationships, and business logic.
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Multi-step Workflows */}
                <motion.div
                  whileHover={{ scale: 1.02, x: 4 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className="bg-white border border-gray-200 rounded-2xl p-6 cursor-pointer group hover:border-gray-400 hover:shadow-md"
                >
                  <div className="flex items-start space-x-4">
                    <motion.div 
                      className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center mt-1"
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    >
                      <Rocket className="w-5 h-5 text-gray-700" />
                    </motion.div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">
                        Executes Complex Workflows
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        Breaks down complex requests into actionable steps across multiple platforms automatically. 
                        Handles dependencies, error recovery, and optimization.
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Learning & Adaptation */}
                <motion.div
                  whileHover={{ scale: 1.02, x: 4 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className="bg-white border border-gray-200 rounded-2xl p-6 cursor-pointer group hover:border-gray-400 hover:shadow-md"
                >
                  <div className="flex items-start space-x-4">
                    <motion.div 
                      className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center mt-1"
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    >
                      <Brain className="w-5 h-5 text-gray-700" />
                    </motion.div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">
                        Learns Your Preferences
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        Adapts to your communication style and business patterns for increasingly personalized automation. 
                        Remembers context and improves over time.
                      </p>
                    </div>
                  </div>
                </motion.div>

              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Integrations Section */}
      <div className="bg-white text-black relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
          
          {/* Header */}
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-500 font-semibold text-sm tracking-wide uppercase mb-4">
              Integrations
            </p>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-6 text-gray-900">
              Works with the tools you already use.
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
              No API configuration or complicated setups. Autoass works with your existing tech 
              stack immediately. Get productive from day one without changing how you work.
            </p>
          </motion.div>

          {/* Category Tabs */}
          <div className="relative mb-12">
            {/* Category buttons */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
              {categories.map((category, index) => {
                const IconComponent = category.icon;
                const isActive = activeCategory === index;
                
                return (
                  <motion.button
                    key={category.name}
                    onClick={() => animationComplete && setActiveCategory(index)}
                    className={`relative flex items-center space-x-3 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                      isActive 
                        ? 'bg-black text-white shadow-sm' 
                        : 'bg-gray-100 text-gray-600 hover:text-gray-900 hover:bg-gray-200'
                    }`}
                    whileHover={animationComplete ? { scale: 1.02 } : {}}
                  >
                    <IconComponent className={`w-4 h-4 ${isActive ? 'text-white' : 'text-gray-500'}`} />
                    <span className="text-sm">{category.name}</span>
                  </motion.button>
                );
              })}
            </div>
            
            {/* Progressive Line Animation */}
            <div className="relative h-1 bg-gray-200 rounded-full mx-auto max-w-2xl">
              <motion.div
                className="absolute top-0 left-0 h-full bg-black rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: `${progressiveLineWidth}%` }}
                transition={{ 
                  duration: 4, 
                  ease: "easeInOut",
                  delay: 0.5
                }}
              />
              
              {/* Static tab markers */}
              {categories.map((_, index) => (
                <motion.div
                  key={index}
                  className="absolute top-1/2 transform -translate-y-1/2 w-3 h-3 bg-gray-300 rounded-full border-2 border-white shadow-sm"
                  style={{ 
                    left: `${(index / (categories.length - 1)) * 100}%`,
                    marginLeft: '-6px'
                  }}
                  animate={{
                    backgroundColor: progressiveLineWidth > (index / (categories.length - 1)) * 100 ? "#000000" : "#d1d5db"
                  }}
                  transition={{
                    duration: 0.3,
                    delay: 0.5 + (index * 0.8)
                  }}
                />
              ))}
            </div>
          </div>

          {/* Company Grid */}
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
            layout
          >
            <AnimatePresence mode="wait">
              {showCompanies && categories[activeCategory].companies.map((company, index) => (
                <motion.div
                  key={`${activeCategory}-${company.name}`}
                  initial={{ opacity: 0, y: 30, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.8 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: animationComplete ? index * 0.1 : 2.5 + (index * 0.2),
                    ease: [0.4, 0, 0.2, 1]
                  }}
                  whileHover={{ 
                    scale: 1.05, 
                    y: -4,
                    transition: { type: "spring", stiffness: 400, damping: 17 }
                  }}
                  className="bg-white rounded-xl p-6 border border-gray-200 hover:border-gray-400 hover:shadow-md transition-all duration-200 cursor-pointer group"
                >
                  <div className="flex flex-col items-center space-y-4">
                    {/* Company logo placeholder */}
                    <motion.div 
                      className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-gray-200 transition-colors duration-200"
                      initial={{ rotate: -10, scale: 0.8 }}
                      animate={{ rotate: 0, scale: 1 }}
                      transition={{ 
                        delay: animationComplete ? index * 0.1 + 0.3 : 2.8 + (index * 0.2),
                        type: "spring", 
                        stiffness: 400, 
                        damping: 17 
                      }}
                    >
                      <span className="text-xl font-bold text-gray-700">
                        {company.logo}
                      </span>
                    </motion.div>
                    
                    {/* Company name */}
                    <motion.h3 
                      className="font-semibold text-gray-900 text-center text-sm"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ 
                        delay: animationComplete ? index * 0.1 + 0.5 : 3.0 + (index * 0.2)
                      }}
                    >
                      {company.name}
                    </motion.h3>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* CTA Button */}
          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-black text-white font-semibold px-8 py-4 rounded-xl hover:bg-gray-900 transition-colors duration-200 shadow-sm"
            >
              Explore all integrations
            </motion.button>
          </motion.div>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-scroll {
          animation: scroll 40s linear infinite;
        }
      `}</style>
      
      {/* AI Chatbot */}
      <AIChatbot />
    </div>
  );
};

export default LandingPage;
