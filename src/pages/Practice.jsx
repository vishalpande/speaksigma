// src/pages/Practice.jsx
// or src/components/Practice.jsx

import React from 'react';
import { Link } from 'react-router-dom'; // Optional: remove if not using React Router
import { useSelector } from 'react-redux';

const Practice = () => {
  // Optional: Pull user data from Redux
  const user = useSelector((state) => state.auth?.user || { name: 'Sarah Chen' });

  const messages = [
    {
      sender: 'ai',
      text: "Hello! I'm your AI conversation partner. Today we'll practice a business meeting scenario. Let's start with introductions. Can you introduce yourself as if you're meeting a new colleague?",
      time: '2:30 PM',
    },
    {
      sender: 'user',
      text: "Hi there! My name is Sarah Chen, and I'm the new marketing manager. I'm excited to be working with the team on upcoming projects.",
      time: '2:31 PM',
      score: '92%',
    },
    {
      sender: 'ai',
      text: 'Nice to meet you, Sarah! That was excellent pronunciation. I noticed particularly good emphasis on "excited" and "upcoming." Now, can you tell me about your previous experience in marketing?',
      time: '2:32 PM',
    },
  ];

  return (
    <>
      {/* Header - Dashboard Navigation */}
      <header className="bg-white border-b border-neutral-200 px-6 py-4 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <i className="fa-solid fa-microphone text-2xl text-neutral-800"></i>
              <span className="text-xl font-semibold text-neutral-900">SpeakAI</span>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <Link to="/dashboard" className="text-neutral-700 hover:text-neutral-900 transition">
                Dashboard
              </Link>
              <Link to="/practice" className="text-neutral-900 font-medium border-b-2 border-neutral-900 pb-1">
                Practice
              </Link>
              <Link to="/progress" className="text-neutral-700 hover:text-neutral-900 transition">
                Progress
              </Link>
              <Link to="/library" className="text-neutral-700 hover:text-neutral-900 transition">
                Library
              </Link>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <img
                src="https://api.dicebear.com/7.x/notionists/svg?scale=200&seed=4521"
                alt="User Avatar"
                className="w-8 h-8 rounded-full border border-neutral-200"
              />
              <span className="text-neutral-700 font-medium">{user.name}</span>
            </div>
            <button className="text-neutral-700 hover:text-neutral-900 transition">
              <i className="fa-solid fa-cog text-lg"></i>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="bg-neutral-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Session Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-neutral-900 mb-2">
                  Interactive Speaking Session
                </h1>
                <p className="text-neutral-600">
                  Practice conversation with AI feedback and real-time pronunciation scoring
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <button className="bg-neutral-200 text-neutral-700 px-4 py-2 rounded-lg hover:bg-neutral-300 transition flex items-center">
                  <i className="fa-solid fa-pause mr-2"></i>Pause Session
                </button>
                <button className="bg-neutral-900 text-white px-4 py-2 rounded-lg hover:bg-neutral-800 transition flex items-center font-medium">
                  <i className="fa-solid fa-stop mr-2"></i>End Session
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-6 text-sm text-neutral-600">
              <div className="flex items-center space-x-2">
                <i className="fa-solid fa-clock"></i>
                <span>Session Time: 12:45</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="fa-solid fa-chart-line"></i>
                <span>Current Score: 87%</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="fa-solid fa-microphone"></i>
                <span>Topic: Business Meeting</span>
              </div>
            </div>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Conversation Area */}
            <div className="lg:col-span-2 space-y-6">
              {/* Conversation Practice */}
              <div className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-neutral-900">Conversation Practice</h2>
                  <div className="flex items-center space-x-2">
                    <button className="text-neutral-500 hover:text-neutral-700 transition">
                      <i className="fa-solid fa-volume-up text-lg"></i>
                    </button>
                    <button className="text-neutral-500 hover:text-neutral-700 transition">
                      <i className="fa-solid fa-closed-captioning text-lg"></i>
                    </button>
                  </div>
                </div>

                {/* Chat Messages */}
                <div className="h-96 overflow-y-auto bg-neutral-50 rounded-lg p-4 mb-6 space-y-6">
                  {messages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`flex items-start space-x-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}
                    >
                      {msg.sender === 'ai' && (
                        <div className="bg-neutral-200 rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
                          <i className="fa-solid fa-robot text-neutral-600"></i>
                        </div>
                      )}

                      <div className={`flex-1 ${msg.sender === 'user' ? 'text-right' : ''}`}>
                        <div
                          className={`inline-block max-w-md rounded-lg p-3 border ${
                            msg.sender === 'user'
                              ? 'bg-neutral-900 text-white'
                              : 'bg-white text-neutral-800'
                          }`}
                        >
                          <p>{msg.text}</p>
                        </div>
                        <div className="text-xs text-neutral-500 mt-1">
                          {msg.sender === 'ai' ? 'AI Coach' : 'You'} • {msg.time}
                          {msg.score && <span className="ml-2 font-medium text-green-600">Score: {msg.score}</span>}
                        </div>
                      </div>

                      {msg.sender === 'user' && (
                        <img
                          src="https://api.dicebear.com/7.x/notionists/svg?scale=200&seed=4521"
                          alt="User"
                          className="w-10 h-10 rounded-full flex-shrink-0"
                        />
                      )}
                    </div>
                  ))}
                </div>

                {/* Input Area */}
                <div className="flex items-center space-x-4">
                  <button className="bg-neutral-900 text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-neutral-800 transition shadow-lg">
                    <i className="fa-solid fa-microphone text-lg"></i>
                  </button>
                  <div className="flex-1 bg-neutral-100 rounded-lg px-4 py-3">
                    <span className="text-neutral-500 text-sm">
                      Click and hold to speak, or type your response...
                    </span>
                  </div>
                  <button className="text-neutral-500 hover:text-neutral-700 transition">
                    <i className="fa-solid fa-keyboard text-lg"></i>
                  </button>
                </div>
              </div>

              {/* Real-time Feedback */}
              <div className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-neutral-900 mb-4">Real-time Analysis</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h4 className="text-sm text-neutral-600 mb-3">Pronunciation Accuracy</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Overall</span>
                        <span className="font-medium text-neutral-900">87%</span>
                      </div>
                      <div className="w-full bg-neutral-200 rounded-full h-2">
                        <div className="bg-neutral-700 h-2 rounded-full w-[87%]"></div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm text-neutral-600 mb-3">Fluency Score</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Speaking Rate</span>
                        <span className="font-medium text-neutral-900">Good</span>
                      </div>
                      <div className="w-full bg-neutral-200 rounded-full h-2">
                        <div className="bg-neutral-700 h-2 rounded-full w-[78%]"></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm text-neutral-600 mb-3">Word-level Feedback</h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-neutral-100 text-neutral-800 px-2 py-1 rounded text-sm">excited ✓</span>
                    <span className="bg-neutral-100 text-neutral-800 px-2 py-1 rounded text-sm">marketing ✓</span>
                    <span className="bg-neutral-100 text-neutral-800 px-2 py-1 rounded text-sm">manager ~</span>
                    <span className="bg-neutral-100 text-neutral-800 px-2 py-1 rounded text-sm">projects ✓</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Session Controls */}
              <div className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-neutral-900 mb-4">Session Controls</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-neutral-600 block mb-2">Speaking Speed</label>
                    <div className="flex items-center space-x-3">
                      <span className="text-xs text-neutral-500">Slow</span>
                      <div className="flex-1 bg-neutral-200 rounded-full h-2 relative">
                        <div className="bg-neutral-700 h-2 rounded-full w-[60%]"></div>
                        <div className="absolute top-1/2 left-[60%] w-4 h-4 bg-neutral-900 rounded-full -translate-x-1/2 -translate-y-1/2 shadow"></div>
                      </div>
                      <span className="text-xs text-neutral-500">Fast</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm text-neutral-600 block mb-2">Difficulty Level</label>
                    <select className="w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-400">
                      <option>Intermediate</option>
                      <option>Beginner</option>
                      <option>Advanced</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm text-neutral-600 block mb-2">Accent Target</label>
                    <select className="w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-400">
                      <option>American English</option>
                      <option>British English</option>
                      <option>Australian English</option>
                      <option>Canadian English</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Session Statistics */}
              <div className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-neutral-900 mb-4">Session Statistics</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-neutral-600">Words Spoken</span>
                    <span className="text-lg font-medium text-neutral-900">156</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-neutral-600">Pronunciation Score</span>
                    <span className="text-lg font-medium text-neutral-900">87%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-neutral-600">Fluency Score</span>
                    <span className="text-lg font-medium text-neutral-900">78%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-neutral-600">Speaking Time</span>
                    <span className="text-lg font-medium text-neutral-900">8m 32s</span>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-neutral-900 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button className="w-full flex items-center space-x-3 p-3 bg-neutral-50 rounded-lg border hover:bg-neutral-100 transition text-left">
                    <i className="fa-solid fa-refresh text-neutral-600"></i>
                    <span className="text-sm text-neutral-700">New Topic</span>
                  </button>
                  <button className="w-full flex items-center space-x-3 p-3 bg-neutral-50 rounded-lg border hover:bg-neutral-100 transition text-left">
                    <i className="fa-solid fa-save text-neutral-600"></i>
                    <span className="text-sm text-neutral-700">Save Progress</span>
                  </button>
                  <button className="w-full flex items-center space-x-3 p-3 bg-neutral-50 rounded-lg border hover:bg-neutral-100 transition text-left">
                    <i className="fa-solid fa-share text-neutral-600"></i>
                    <span className="text-sm text-neutral-700">Share Session</span>
                  </button>
                </div>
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
                  <li><a href="#" className="hover:text-neutral-900 transition">{section === 'Support' ? 'Contact' : section === 'Company' ? 'Blog' : 'Pricing'}</a></li>
                  <li><a href="#" className="hover:text-neutral-900 transition">{section === 'Product' ? 'API' : section === 'Company' ? 'Careers' : 'Privacy'}</a></li>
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

export default Practice;