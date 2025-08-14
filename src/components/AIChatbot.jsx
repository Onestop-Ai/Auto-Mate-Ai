import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  ArrowUp,
  MessageSquare
} from 'lucide-react';

const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: 'Hi! I\'m your AI Assistant. What do you want to know about automation tools and AI?',
      timestamp: new Date(),
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Knowledge base for RAG-style responses
  const knowledgeBase = {
    greetings: {
      keywords: ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening', 'greetings', 'howdy', 'what\'s up', 'sup'],
      responses: [
        'Hello! I\'m your AI assistant specializing in automation and AI tools. How can I help you streamline your workflows today?',
        'Hi there! Welcome to Autoass. I\'m here to help you discover the power of intelligent automation. What would you like to know?',
        'Hey! Great to see you here. I can help you with automation workflows, AI integrations, and tool recommendations. What\'s on your mind?',
        'Hello! I\'m excited to help you explore automation possibilities. Whether you\'re looking to save time or boost productivity, I\'ve got you covered!'
      ]
    },
    automation: {
      keywords: ['automation', 'automate', 'workflow', 'process', 'task', 'efficiency'],
      responses: [
        'Automation tools help streamline repetitive tasks and improve workflow efficiency. Autoass specializes in intelligent automation that learns from your patterns.',
        'With automation, you can reduce manual work by up to 80% and focus on strategic initiatives. Our platform offers no-code automation solutions.',
        'Modern automation tools integrate with 500+ apps and services, creating seamless workflows across your entire tech stack.'
      ]
    },
    ai: {
      keywords: ['ai', 'artificial intelligence', 'machine learning', 'smart', 'intelligent'],
      responses: [
        'AI technology powers intelligent decision-making and predictive analytics. Our platform uses advanced AI to understand context and automate complex processes.',
        'Artificial Intelligence in automation means your tools get smarter over time, learning from your preferences and optimizing workflows automatically.',
        'AI-driven automation can analyze patterns, predict outcomes, and make intelligent decisions without human intervention.'
      ]
    },
    integration: {
      keywords: ['integration', 'connect', 'sync', 'api', 'platform', 'tool'],
      responses: [
        'Our platform integrates with 500+ popular tools including Slack, Gmail, Salesforce, Notion, and more. Set up takes just minutes.',
        'Seamless integrations mean your data flows automatically between platforms, eliminating manual data entry and reducing errors.',
        'Connect your favorite tools and create powerful automation workflows that work across your entire tech ecosystem.'
      ]
    },
    pricing: {
      keywords: ['price', 'cost', 'plan', 'subscription', 'free', 'paid'],
      responses: [
        'We offer flexible pricing plans starting with a free tier for basic automation. Pro plans start at $29/month with advanced features.',
        'Our pricing is designed to scale with your needs. From individual users to enterprise teams, we have plans that deliver ROI.',
        'Try our platform free for 14 days with full access to all features. No credit card required to get started.'
      ]
    },
    features: {
      keywords: ['feature', 'capability', 'function', 'what can', 'how does'],
      responses: [
        'Key features include drag-and-drop workflow builder, real-time analytics, team collaboration, and 500+ integrations.',
        'Our platform offers intelligent triggers, conditional logic, data transformation, scheduled tasks, and comprehensive reporting.',
        'Advanced features include AI-powered suggestions, custom functions, webhook support, and enterprise-grade security.'
      ]
    }
  };

  const suggestionQuestions = [
    "Generate Summary",
    "Are they a good fit for my job post?", 
    "What is their training style?",
    "How can I automate my workflow?",
    "What integrations are available?",
    "Tell me about AI automation"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const findBestResponse = (userMessage) => {
    const lowercaseMessage = userMessage.toLowerCase();
    let bestMatch = null;
    let maxMatches = 0;

    // Find the category with the most keyword matches
    Object.entries(knowledgeBase).forEach(([category, data]) => {
      const matches = data.keywords.filter(keyword => 
        lowercaseMessage.includes(keyword)
      ).length;
      
      if (matches > maxMatches) {
        maxMatches = matches;
        bestMatch = category;
      }
    });

    // Return a random response from the best matching category
    if (bestMatch && maxMatches > 0) {
      const responses = knowledgeBase[bestMatch].responses;
      return responses[Math.floor(Math.random() * responses.length)];
    }

    // Default responses for unmatched queries
    const defaultResponses = [
      "That's an interesting question! I specialize in automation and AI tools. Could you tell me more about what specific workflow or process you'd like to automate?",
      "I'd be happy to help! For the best assistance with automation solutions, could you provide more details about your use case?",
      "Great question! I can help you with automation workflows, AI integrations, and tool recommendations. What specific challenge are you trying to solve?"
    ];

    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      text: inputMessage,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        type: 'bot',
        text: findBestResponse(inputMessage),
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 2000);
  };

  const handleSuggestionClick = (suggestion) => {
    setInputMessage(suggestion);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      <motion.div
        className={`fixed bottom-6 right-6 z-50 ${isOpen ? 'hidden' : 'block'}`}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ 
          type: "spring", 
          stiffness: 300, 
          damping: 20,
          delay: 0.5 
        }}
      >
        {/* Glassmorphism Container */}
        <motion.button
          onClick={() => setIsOpen(true)}
          className="relative w-12 h-12 backdrop-blur-xl bg-white/20 border border-white/30 rounded-full shadow-2xl flex items-center justify-center overflow-hidden group"
          whileHover={{ 
            scale: 1.05,
            backgroundColor: "rgba(255, 255, 255, 0.25)",
            borderColor: "rgba(255, 255, 255, 0.4)"
          }}
          whileTap={{ scale: 0.95 }}
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
          }}
        >
          {/* Animated Background Gradient */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-green-400/20 via-blue-500/20 to-purple-600/20 rounded-2xl"
            animate={{
              background: [
                'linear-gradient(45deg, rgba(34, 197, 94, 0.2), rgba(59, 130, 246, 0.2))',
                'linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(147, 51, 234, 0.2))',
                'linear-gradient(225deg, rgba(147, 51, 234, 0.2), rgba(34, 197, 94, 0.2))',
                'linear-gradient(315deg, rgba(34, 197, 94, 0.2), rgba(59, 130, 246, 0.2))'
              ]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />
          
          {/* Icon */}
          <motion.div
            className="relative z-10"
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          >
            <MessageSquare className="w-5 h-5 text-gray-700 drop-shadow-sm" />
          </motion.div>
          
          {/* Shimmer Effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12"
            initial={{ x: '-100%' }}
            animate={{ x: '200%' }}
            transition={{ 
              duration: 2, 
              repeat: Infinity, 
              repeatDelay: 3,
              ease: "easeInOut"
            }}
          />
        </motion.button>
      </motion.div>

      {/* Chat Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-6 right-6 w-96 h-[600px] bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-2xl shadow-2xl z-50 flex flex-col"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200/50">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 backdrop-blur-xl bg-white/20 border border-white/30 rounded-xl flex items-center justify-center overflow-hidden"
                     style={{
                       background: 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))',
                       backdropFilter: 'blur(20px)',
                       WebkitBackdropFilter: 'blur(20px)',
                       boxShadow: '0 4px 16px 0 rgba(31, 38, 135, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
                     }}>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-green-400/30 to-blue-500/30 rounded-xl"
                    animate={{
                      background: [
                        'linear-gradient(45deg, rgba(34, 197, 94, 0.3), rgba(59, 130, 246, 0.3))',
                        'linear-gradient(135deg, rgba(59, 130, 246, 0.3), rgba(147, 51, 234, 0.3))',
                        'linear-gradient(225deg, rgba(147, 51, 234, 0.3), rgba(34, 197, 94, 0.3))'
                      ]
                    }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  />
                  <MessageSquare className="w-5 h-5 text-gray-700 relative z-10 drop-shadow-sm" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">AI Assist</h3>
                  <div className="flex items-center gap-1">
                    <motion.div 
                      className="w-2 h-2 bg-green-500 rounded-full"
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <span className="text-xs text-gray-500">Online</span>
                  </div>
                </div>
              </div>
              <motion.button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-gray-100/80 rounded-full transition-colors backdrop-blur-sm"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <X className="w-4 h-4 text-gray-500" />
              </motion.button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl ${
                      message.type === 'user'
                        ? 'bg-gradient-to-r from-green-400 to-green-500 text-white'
                        : 'bg-gray-100/80 text-gray-800'
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                  </div>
                </motion.div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <motion.div
                  className="flex justify-start"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="bg-gray-100/80 p-3 rounded-2xl">
                    <div className="flex space-x-1">
                      <motion.div
                        className="w-2 h-2 bg-gray-400 rounded-full"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ repeat: Infinity, duration: 0.8, delay: 0 }}
                      />
                      <motion.div
                        className="w-2 h-2 bg-gray-400 rounded-full"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ repeat: Infinity, duration: 0.8, delay: 0.2 }}
                      />
                      <motion.div
                        className="w-2 h-2 bg-gray-400 rounded-full"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ repeat: Infinity, duration: 0.8, delay: 0.4 }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Suggestion Pills */}
            {messages.length === 1 && (
              <div className="px-4 pb-2">
                <div className="flex flex-wrap gap-2 mb-4">
                  {suggestionQuestions.slice(0, 3).map((suggestion, index) => (
                    <motion.button
                      key={index}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="px-3 py-2 bg-gray-100/80 hover:bg-gray-200/80 text-xs text-gray-700 rounded-full transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {suggestion}
                    </motion.button>
                  ))}
                </div>
                <button className="text-xs text-gray-500 hover:text-gray-700 transition-colors">
                  Show more
                </button>
              </div>
            )}

            {/* Input Area */}
            <div className="p-4 border-t border-gray-200/50">
              <div className="flex items-center gap-2">
                <div className="flex-1 relative">
                  <textarea
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask me anything..."
                    className="w-full resize-none bg-gray-100/80 border-none rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-400/50"
                    rows="1"
                    style={{ minHeight: '44px', maxHeight: '100px' }}
                  />
                </div>
                <motion.button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim()}
                  className="w-10 h-10 bg-gradient-to-r from-green-400 to-green-500 text-white rounded-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ArrowUp className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIChatbot;
