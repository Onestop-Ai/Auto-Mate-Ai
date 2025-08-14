import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Settings, Check, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const PricingPage = () => {
  const [billingCycle, setBillingCycle] = useState('Monthly');
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const plans = [
    {
      name: 'Pro 20',
      price: billingCycle === 'Monthly' ? 20 : 200,
      description: 'Perfect for light users and small projects',
      features: [
        '20M credits monthly (~100 tasks)',
        'Customer support'
      ],
      recommended: false
    },
    {
      name: 'Pro 50',
      price: billingCycle === 'Monthly' ? 45 : 450,
      description: 'Our most popular plan for professionals',
      features: [
        '50M credits monthly (~250 tasks)',
        'Priority customer support'
      ],
      recommended: true
    },
    {
      name: 'Pro 100',
      price: billingCycle === 'Monthly' ? 80 : 800,
      description: 'For power users with high volume needs',
      features: [
        '100M credits monthly (~500 tasks)',
        'Priority customer support'
      ],
      recommended: false
    },
    {
      name: 'Pro 200',
      price: billingCycle === 'Monthly' ? 140 : 1400,
      description: 'For teams and high-demand automations',
      features: [
        '200M credits monthly (~1000 tasks)',
        'Priority customer support'
      ],
      recommended: false
    }
  ];

  const testimonials = [
    {
      text: "Honestly wasn't sure about another automation tool, but this thing actually works. Set up three workflows last week and they've been running perfectly. Finally have my weekends back.",
      author: "Mike Chen",
      role: "Marketing Director",
      rating: 5
    },
    {
      text: "Used to spend 2 hours every morning just moving data between our systems. Now it happens automatically while I sleep. Worth every penny.",
      author: "Lisa Rodriguez",
      role: "Operations Manager",
      rating: 5
    },
    {
      text: "My clients always ask how I respond so fast to their requests. Little do they know it's all automated now. Game changer for my freelance business.",
      author: "Alex Thompson",
      role: "Freelance Designer",
      rating: 5
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen bg-gray-50 overflow-y-auto">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Your Current Plan</h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-lg font-medium text-blue-600">Trial</span>
              <span className="text-sm text-gray-600">Trial - 7 days left</span>
            </div>
          </div>
          <Button className="bg-black text-white hover:bg-gray-800">
            <Settings className="w-4 h-4 mr-2" />
            Manage Subscription
          </Button>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* Credits Usage Section */}
        <Card className="bg-white border border-gray-200 p-6">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Credits Usage</h2>
              <span className="text-sm text-gray-600">162,220 / 10,000,000</span>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '1.6%' }}></div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Total Credits</p>
                <p className="text-2xl font-bold text-gray-900">10,000,000</p>
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Used Credits</p>
                <p className="text-2xl font-bold text-gray-900">162,220</p>
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Remaining Credits</p>
                <p className="text-2xl font-bold text-gray-900">9,837,780</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Trial Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-white border border-gray-200 p-6">
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-900">Trial Ends</h3>
              <p className="text-2xl font-bold text-gray-900">August 18, 2025</p>
            </div>
          </Card>
          <Card className="bg-white border border-gray-200 p-6">
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-900">After Trial</h3>
              <p className="text-gray-600">You'll be charged for the plan you select</p>
            </div>
          </Card>
        </div>

        {/* Supercharge Section */}
        <div className="text-center space-y-4 py-8">
          <h2 className="text-3xl font-bold text-gray-900">Supercharge Your Productivity</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Choose the perfect plan to unlock the full power of Autoass and transform your automation.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex items-center justify-center gap-4">
          <span className={`text-sm font-medium ${billingCycle === 'Monthly' ? 'text-gray-900' : 'text-gray-500'}`}>
            Monthly
          </span>
          <button
            onClick={() => setBillingCycle(billingCycle === 'Monthly' ? 'Yearly' : 'Monthly')}
            className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            <span
              className={`${
                billingCycle === 'Yearly' ? 'translate-x-6' : 'translate-x-1'
              } inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
            />
          </button>
          <div className="flex items-center gap-2">
            <span className={`text-sm font-medium ${billingCycle === 'Yearly' ? 'text-gray-900' : 'text-gray-500'}`}>
              Yearly
            </span>
            <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">
              Save 17%
            </span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className={`relative bg-white border-2 p-6 h-full flex flex-col ${
                plan.recommended ? 'border-black' : 'border-gray-200'
              }`}>
                {plan.recommended && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-black text-white px-4 py-1 text-sm font-medium rounded-full">
                      Recommended
                    </span>
                  </div>
                )}
                
                <div className="flex-1 space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                    <div className="mt-2">
                      <span className="text-3xl font-bold text-gray-900">${plan.price}</span>
                      <span className="text-gray-600">/{billingCycle === 'Monthly' ? 'month' : 'year'}</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">{plan.description}</p>
                  </div>

                  <Button className="w-full bg-black text-white hover:bg-gray-800">
                    Get Started
                  </Button>

                  <div className="space-y-3">
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Team Plans Section */}
        <Card className="bg-white border border-gray-200 p-8 text-center">
          <div className="max-w-2xl mx-auto space-y-4">
            <h3 className="text-2xl font-bold text-gray-900">Need a Team Plan?</h3>
            <p className="text-gray-600">
              Our team plans offer shared credits, centralized billing, and advanced collaboration features.
            </p>
            <Button className="bg-black text-white hover:bg-gray-800">
              Contact Sales for Team Plans
            </Button>
          </div>
        </Card>

        {/* Testimonials Section */}
        <div className="space-y-6">
          <div className="text-center">
            <span className="text-sm font-medium text-blue-600 uppercase tracking-wide">Testimonials</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2">Loved by businesses worldwide</h2>
          </div>

          <div className="relative">
            <Card className="bg-white border border-gray-200 p-8 max-w-4xl mx-auto">
              <div className="text-center space-y-6">
                <div className="flex justify-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <blockquote className="text-lg text-gray-700 leading-relaxed">
                  "{testimonials[currentTestimonial].text}"
                </blockquote>
                
                <div>
                  <p className="font-semibold text-gray-900">
                    {testimonials[currentTestimonial].author}
                  </p>
                  <p className="text-gray-600">
                    {testimonials[currentTestimonial].role}
                  </p>
                </div>
              </div>
            </Card>

            {/* Navigation Buttons */}
            <button
              onClick={prevTestimonial}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-white border border-gray-300 hover:bg-gray-50 transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-white border border-gray-300 hover:bg-gray-50 transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* Testimonial Dots */}
          <div className="flex justify-center gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentTestimonial ? 'bg-black' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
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

export default PricingPage;
