// src/pages/PronunciationPractice.jsx
// or src/components/PronunciationPractice.jsx

import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom'; // Remove if not using React Router

const PronunciationPractice = () => {
  // Optional: Pull user data from Redux (e.g., avatar, notifications)
  const user = useSelector((state) => state.auth?.user || { name: 'User' });

  return (
    <>
      {/* Header - Logged-in User View */}
      <header className="bg-white border-b border-neutral-200 px-6 py-4 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <i className="fa-solid fa-microphone text-2xl text-neutral-800"></i>
              <span className="text-xl font-semibold text-neutral-900">SpeakAI</span>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <Link to="/features" className="text-neutral-700 hover:text-neutral-900 transition">
                Features
              </Link>
              <Link to="/pricing" className="text-neutral-700 hover:text-neutral-900 transition">
                Pricing
              </Link>
              <Link to="/about" className="text-neutral-700 hover:text-neutral-900 transition">
                About
              </Link>
              <Link to="/support" className="text-neutral-700 hover:text-neutral-900 transition">
                Support
              </Link>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <button className="text-neutral-700 hover:text-neutral-900 transition">
              <i className="fa-solid fa-bell text-lg"></i>
            </button>
            <img
              src="https://api.dicebear.com/7.x/notionists/svg?scale=200&seed=42"
              alt="User avatar"
              className="w-9 h-9 rounded-full border border-neutral-200 object-cover"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="bg-neutral-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Back to Dashboard */}
          <div className="mb-6">
            <Link
              to="/dashboard"
              className="inline-flex items-center space-x-2 text-neutral-600 hover:text-neutral-900 transition"
            >
              <i className="fa-solid fa-arrow-left"></i>
              <span>Back to Dashboard</span>
            </Link>
          </div>

          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-neutral-900 mb-2">
              Pronunciation & Fluency Evaluation
            </h1>
            <p className="text-neutral-600">
              Practice speaking and receive real-time feedback on your pronunciation accuracy and fluency
            </p>
          </div>

          {/* Main Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Practice Interface */}
            <div className="lg:col-span-2 space-y-6">
              {/* Speaking Practice Card */}
              <div className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-neutral-900">Speaking Practice</h2>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-neutral-600">Accent:</span>
                    <select className="border border-neutral-300 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-400">
                      <option>US English</option>
                      <option>UK English</option>
                      <option>Australian</option>
                      <option>Canadian</option>
                    </select>
                  </div>
                </div>

                {/* Prompt Area */}
                <div className="bg-neutral-50 rounded-lg p-6 mb-6 border border-neutral-200">
                  <div className="flex items-start space-x-3 mb-4">
                    <i className="fa-solid fa-lightbulb text-neutral-400 text-lg mt-1"></i>
                    <div>
                      <h3 className="text-sm uppercase tracking-wider text-neutral-500 mb-2">
                        Practice Prompt
                      </h3>
                      <p className="text-lg text-neutral-900 leading-relaxed">
                        The quick brown fox jumps over the lazy dog near the beautiful garden with colorful flowers blooming in spring.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
                    <div className="flex items-center space-x-4 text-sm text-neutral-600">
                      <span>
                        <i className="fa-solid fa-layer-group mr-2"></i>Difficulty: Intermediate
                      </span>
                      <span>
                        <i className="fa-solid fa-clock mr-2"></i>~15 seconds
                      </span>
                    </div>
                    <button className="flex items-center text-neutral-600 hover:text-neutral-900 transition">
                      <i className="fa-solid fa-rotate-right mr-2"></i>New Prompt
                    </button>
                  </div>
                </div>

                {/* Recording Controls */}
                <div className="flex flex-col items-center py-8">
                  <div className="relative mb-6">
                    <div className="w-32 h-32 rounded-full bg-neutral-900 flex items-center justify-center cursor-pointer hover:bg-neutral-800 transition-all shadow-lg">
                      <i className="fa-solid fa-microphone text-white text-4xl"></i>
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-12 h-12 rounded-full bg-white border-4 border-neutral-900 flex items-center justify-center shadow-md">
                      <span className="text-sm font-medium text-neutral-900">0:00</span>
                    </div>
                  </div>
                  <p className="text-neutral-600 mb-4">Click to start recording</p>
                  <div className="flex items-center space-x-3">
                    <button className="px-6 py-2 border border-neutral-300 rounded-lg text-neutral-700 hover:bg-neutral-50 transition flex items-center">
                      <i className="fa-solid fa-play mr-2"></i>Listen to Example
                    </button>
                    <button className="px-6 py-2 bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition flex items-center font-medium">
                      <i className="fa-solid fa-microphone mr-2"></i>Start Recording
                    </button>
                  </div>
                </div>

                {/* Waveform Placeholder */}
                <div className="bg-neutral-100 rounded-lg h-24 flex items-center justify-center border border-neutral-200">
                  <span className="text-neutral-500 text-sm">Audio waveform will appear here</span>
                </div>
              </div>

              {/* Real-Time Feedback */}
              <div className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                <h2 className="text-xl font-semibold text-neutral-900 mb-6">Real-Time Feedback</h2>
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {['Pronunciation', 'Fluency', 'Accuracy'].map((label) => (
                    <div
                      key={label}
                      className="bg-neutral-50 rounded-lg p-4 border border-neutral-200 text-center"
                    >
                      <div className="text-3xl font-bold text-neutral-900 mb-2">--</div>
                      <div className="text-sm text-neutral-600">{label}</div>
                      <div className="text-xs text-neutral-500 mt-1">out of 100</div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-neutral-200 pt-6">
                  <h3 className="text-sm font-semibold text-neutral-900 mb-4 uppercase tracking-wider">
                    Word-by-Word Analysis
                  </h3>
                  <div className="bg-neutral-50 rounded-lg p-8 border border-neutral-200 text-center">
                    <p className="text-neutral-500">
                      Record your speech to see detailed word-by-word pronunciation analysis
                    </p>
                  </div>
                </div>
              </div>

              {/* Phoneme Breakdown */}
              <div className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-neutral-900">Phoneme Breakdown</h2>
                  <button className="text-sm text-neutral-600 hover:text-neutral-900 flex items-center">
                    <i className="fa-solid fa-circle-info mr-2"></i>What is this?
                  </button>
                </div>
                <div className="bg-neutral-50 rounded-lg p-8 border border-neutral-200 text-center">
                  <i className="fa-solid fa-waveform-lines text-4xl text-neutral-300 mb-4"></i>
                  <p className="text-neutral-500">
                    Detailed phoneme analysis will appear after recording
                  </p>
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Session Stats */}
              <div className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-neutral-900 mb-4">Session Stats</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-neutral-600 text-sm">Attempts</span>
                    <span className="text-neutral-900 text-lg font-medium">0</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600 text-sm">Duration</span>
                    <span className="text-neutral-900 text-lg font-medium">0m 0s</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600 text-sm">Words Practiced</span>
                    <span className="text-neutral-900 text-lg font-medium">0</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600 text-sm">Avg Score</span>
                    <span className="text-neutral-900 text-lg font-medium">--</span>
                  </div>
                </div>
              </div>

              {/* AI Coach Tips */}
              <div className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                <div className="flex items-center space-x-2 mb-4">
                  <i className="fa-solid fa-robot text-neutral-700 text-lg"></i>
                  <h3 className="text-lg font-semibold text-neutral-900">AI Coach Tips</h3>
                </div>
                <div className="space-y-3">
                  {[
                    {
                      title: 'Focus on clear enunciation',
                      tip: 'Take your time with each word and emphasize consonants clearly.',
                    },
                    {
                      title: 'Maintain steady pace',
                      tip: 'Avoid rushing through sentences. Natural pauses are important.',
                    },
                    {
                      title: 'Watch your intonation',
                      tip: 'Use rising and falling tones appropriately for better fluency.',
                    },
                  ].map((item, idx) => (
                    <div key={idx} className="bg-neutral-50 rounded p-3 border border-neutral-200">
                      <p className="text-sm font-medium text-neutral-700 mb-1">{item.title}</p>
                      <p className="text-xs text-neutral-500">{item.tip}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Words to Focus On */}
              <div className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-neutral-900 mb-4">Words to Focus On</h3>
                <div className="space-y-2">
                  {[
                    { word: 'beautiful', ipa: '/ˈbjuː.tɪ.fəl/' },
                    { word: 'blooming', ipa: '/ˈbluː.mɪŋ/' },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3 bg-neutral-50 rounded border border-neutral-200"
                    >
                      <div>
                        <div className="text-neutral-900 font-medium">{item.word}</div>
                        <div className="text-xs text-neutral-500">{item.ipa}</div>
                      </div>
                      <button className="text-neutral-600 hover:text-neutral-900 transition">
                        <i className="fa-solid fa-volume-high text-lg"></i>
                      </button>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-4 py-2 border border-neutral-200 rounded text-sm text-neutral-600 hover:text-neutral-900 transition">
                  View All Words
                </button>
              </div>

              {/* Recent Progress */}
              <div className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-neutral-900 mb-4">Recent Progress</h3>
                <div className="bg-neutral-100 rounded h-32 flex items-center justify-center border border-neutral-200">
                  <span className="text-neutral-500 text-sm">Progress chart (Chart.js placeholder)</span>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-neutral-600">
                  <span>Last 7 days</span>
                  <span className="font-medium text-green-600">+5.2% improvement</span>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-neutral-900 mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  {['Save Session', 'Share Results', 'Export Report'].map((action) => {
                    const icon =
                      action === 'Save Session'
                        ? 'save'
                        : action === 'Share Results'
                        ? 'share'
                        : 'download';
                    return (
                      <button
                        key={action}
                        className="w-full flex items-center p-3 bg-neutral-50 rounded border border-neutral-200 hover:bg-neutral-100 transition text-left"
                      >
                        <i className={`fa-solid fa-${icon} mr-3 text-neutral-600`}></i>
                        <span className="text-neutral-700">{action}</span>
                      </button>
                    );
                  })}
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
                  <li>
                    <a href="#" className="hover:text-neutral-900 transition">
                      {section === 'Product' ? 'Features' : section === 'Company' ? 'About' : 'Help Center'}
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-neutral-900 transition">
                      {section === 'Product' ? 'Pricing' : section === 'Company' ? 'Blog' : 'Contact'}
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-neutral-900 transition">
                      {section === 'Product' ? 'API' : section === 'Company' ? 'Careers' : 'Privacy'}
                    </a>
                  </li>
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

export default PronunciationPractice;