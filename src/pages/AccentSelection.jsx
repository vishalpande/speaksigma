// src/pages/AccentSelection.jsx
// or src/components/AccentSelection.jsx

import React from 'react';
import { Link } from 'react-router-dom'; // Optional: remove if not using React Router

const AccentSelection = () => {
  const popularAccents = [
    {
      name: 'American English',
      variant: 'General American',
      icon: 'flag-usa',
      description: 'The most widely spoken accent in the United States, used in media and business.',
      selected: true,
    },
    {
      name: 'British English',
      variant: 'Received Pronunciation',
      icon: 'crown',
      description: 'The standard accent of British English, often used in formal contexts and broadcasting.',
      selected: false,
    },
    {
      name: 'Australian English',
      variant: 'General Australian',
      icon: 'kangaroo',
      description: 'The most common accent in Australia, known for its distinctive vowel sounds.',
      selected: false,
    },
    {
      name: 'Canadian English',
      variant: 'Standard Canadian',
      icon: 'maple-leaf',
      description: 'A blend of American and British influences with unique Canadian characteristics.',
      selected: false,
    },
  ];

  const regionalAccents = [
    { name: 'New York Accent', variant: 'Distinctive urban American dialect', icon: 'building' },
    { name: 'Scottish English', variant: 'Distinctive Scottish pronunciation', icon: 'bridge' },
    { name: 'Irish English', variant: 'Irish English pronunciation patterns', icon: 'clover' },
    { name: 'Southern American', variant: 'Southern United States dialect', icon: 'sun' },
    { name: 'Cockney English', variant: 'East London working-class accent', icon: 'ship' },
  ];

  return (
    <>
      {/* Header - Public/Landing Style */}
      <header className="bg-white border-b border-neutral-200 px-6 py-4 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <i className="fa-solid fa-microphone text-2xl text-neutral-800"></i>
              <span className="text-xl font-semibold text-neutral-900">SpeakAI</span>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#" className="text-neutral-700 hover:text-neutral-900 transition">Features</a>
              <a href="#" className="text-neutral-700 hover:text-neutral-900 transition">Pricing</a>
              <a href="#" className="text-neutral-700 hover:text-neutral-900 transition">About</a>
              <a href="#" className="text-neutral-700 hover:text-neutral-900 transition">Support</a>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <button className="text-neutral-700 hover:text-neutral-900 font-medium transition">Sign In</button>
            <button className="bg-neutral-900 text-white px-4 py-2 rounded-lg hover:bg-neutral-800 transition font-medium">
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="bg-neutral-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Breadcrumb */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 text-sm text-neutral-600 mb-4">
              <Link to="/dashboard" className="hover:text-neutral-900 transition">Dashboard</Link>
              <i className="fa-solid fa-chevron-right text-xs"></i>
              <Link to="/settings" className="hover:text-neutral-900 transition">Settings</Link>
              <i className="fa-solid fa-chevron-right text-xs"></i>
              <span className="text-neutral-900">Accent & Dialect Selection</span>
            </div>

            <h1 className="text-3xl font-bold text-neutral-900 mb-2">Choose Your Target Accent</h1>
            <p className="text-neutral-600">
              Select the English accent or dialect you want to learn. This will customize your pronunciation training and AI coach feedback.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Accent Selection Grid */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg border border-neutral-200 p-8 shadow-sm">
                {/* Popular Accents */}
                <div className="mb-6">
                  <h2 className="text-xl font-semibold text-neutral-900 mb-4">Popular Accents</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {popularAccents.map((accent) => (
                      <div
                        key={accent.name}
                        className={`rounded-lg p-6 cursor-pointer transition-all ${
                          accent.selected
                            ? 'border-2 border-neutral-900 bg-neutral-50 hover:bg-neutral-100'
                            : 'border border-neutral-200 bg-white hover:bg-neutral-50'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-neutral-300 rounded-full flex items-center justify-center flex-shrink-0">
                              <i className={`fa-solid fa-${accent.icon} text-xl text-neutral-700`}></i>
                            </div>
                            <div>
                              <h3 className="text-lg font-medium text-neutral-900">{accent.name}</h3>
                              <p className="text-sm text-neutral-600">{accent.variant}</p>
                            </div>
                          </div>
                          {accent.selected && (
                            <i className="fa-solid fa-check-circle text-2xl text-neutral-900"></i>
                          )}
                        </div>
                        <p className="text-sm text-neutral-600 mb-3">{accent.description}</p>
                        <button className="text-neutral-700 text-sm hover:text-neutral-900 flex items-center space-x-1 transition">
                          <i className="fa-solid fa-play"></i>
                          <span>Preview Audio Sample</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Regional Variations */}
                <div className="border-t border-neutral-200 pt-6">
                  <h2 className="text-xl font-semibold text-neutral-900 mb-4">Regional Variations</h2>
                  <div className="space-y-3">
                    {regionalAccents.map((accent) => (
                      <div
                        key={accent.name}
                        className="border border-neutral-200 bg-white rounded-lg p-4 cursor-pointer hover:bg-neutral-50 transition flex items-center justify-between"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-neutral-300 rounded-full flex items-center justify-center flex-shrink-0">
                            <i className={`fa-solid fa-${accent.icon} text-neutral-700`}></i>
                          </div>
                          <div>
                            <h4 className="font-medium text-neutral-900">{accent.name}</h4>
                            <p className="text-sm text-neutral-600">{accent.variant}</p>
                          </div>
                        </div>
                        <button className="text-neutral-700 text-sm hover:text-neutral-900 flex items-center space-x-1 transition">
                          <i className="fa-solid fa-play"></i>
                          <span>Preview</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex items-center justify-between">
                <button className="flex items-center space-x-2 text-neutral-700 hover:text-neutral-900 transition">
                  <i className="fa-solid fa-arrow-left"></i>
                  <span>Back to Settings</span>
                </button>
                <div className="flex items-center space-x-3">
                  <button className="border border-neutral-300 text-neutral-700 px-6 py-3 rounded-lg hover:bg-neutral-50 transition">
                    Cancel
                  </button>
                  <button className="bg-neutral-900 text-white px-6 py-3 rounded-lg hover:bg-neutral-800 transition font-medium">
                    Save Selection
                  </button>
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Current Selection */}
              <div className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-neutral-900 mb-4">Current Selection</h3>
                <div className="bg-neutral-50 rounded-lg p-4 mb-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-12 h-12 bg-neutral-300 rounded-full flex items-center justify-center">
                      <i className="fa-solid fa-flag-usa text-xl text-neutral-700"></i>
                    </div>
                    <div>
                      <h4 className="font-medium text-neutral-900">American English</h4>
                      <p className="text-sm text-neutral-600">General American</p>
                    </div>
                  </div>
                  <div className="text-sm text-neutral-600 space-y-2">
                    <div className="flex justify-between">
                      <span>Pronunciation Models:</span>
                      <span className="font-medium text-neutral-900">127</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Training Content:</span>
                      <span className="font-medium text-neutral-900">8,400+</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Voice Samples:</span>
                      <span className="font-medium text-neutral-900">2,100</span>
                    </div>
                  </div>
                </div>
                <button className="w-full bg-neutral-900 text-white px-4 py-3 rounded-lg hover:bg-neutral-800 transition flex items-center justify-center space-x-2 font-medium">
                  <i className="fa-solid fa-waveform"></i>
                  <span>Listen to Full Sample</span>
                </button>
              </div>

              {/* Why Choose an Accent? */}
              <div className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-neutral-900 mb-4">Why Choose an Accent?</h3>
                <div className="space-y-3 text-sm text-neutral-600">
                  <div className="flex items-start space-x-2">
                    <i className="fa-solid fa-check text-neutral-700 mt-1"></i>
                    <p>Personalized pronunciation feedback tailored to your target accent</p>
                  </div>
                  <div className="flex items-start space-x-2">
                    <i className="fa-solid fa-check text-neutral-700 mt-1"></i>
                    <p>AI coach adapts conversation style to match native speakers</p>
                  </div>
                  <div className="flex items-start space-x-2">
                    <i className="fa-solid fa-check text-neutral-700 mt-1"></i>
                    <p>Vocabulary and phrases specific to your chosen dialect</p>
                  </div>
                  <div className="flex items-start space-x-2">
                    <i className="fa-solid fa-check text-neutral-700 mt-1"></i>
                    <p>Cultural context and usage patterns included in lessons</p>
                  </div>
                </div>
              </div>

              {/* Pro Tip */}
              <div className="bg-neutral-900 rounded-lg p-6 text-white">
                <i className="fa-solid fa-lightbulb text-2xl mb-3"></i>
                <h3 className="text-lg font-semibold mb-2">Pro Tip</h3>
                <p className="text-sm text-neutral-300">
                  You can switch accents anytime. Try different ones to broaden your understanding of English variations!
                </p>
              </div>

              {/* Need Help? */}
              <div className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-neutral-900 mb-3">Need Help?</h3>
                <p className="text-sm text-neutral-600 mb-4">
                  Not sure which accent to choose? Our AI can recommend based on your goals.
                </p>
                <button className="w-full border border-neutral-300 text-neutral-700 px-4 py-2 rounded-lg hover:bg-neutral-50 transition text-sm font-medium">
                  Get Recommendation
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-neutral-200 px-6 py-12 mt-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <i className="fa-solid fa-microphone text-xl text-neutral-800"></i>
                <span className="text-lg font-semibold text-neutral-900">SpeakAI</span>
              </div>
              <p className="text-neutral-600 text-sm">
                Advanced AI-powered English speaking and pronunciation training platform.
              </p>
            </div>
            {['Product', 'Company', 'Support'].map((section) => (
              <div key={section}>
                <h4 className="font-semibold text-neutral-900 mb-3">{section}</h4>
                <ul className="space-y-2 text-sm text-neutral-600">
                  <li><a href="#" className="hover:text-neutral-900 transition">Features</a></li>
                  <li><a href="#" className="hover:text-neutral-900 transition">Pricing</a></li>
                  <li><a href="#" className="hover:text-neutral-900 transition">API</a></li>
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-neutral-200 pt-8 text-center text-sm text-neutral-600">
            <p>&copy; 2025 SpeakAI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default AccentSelection;