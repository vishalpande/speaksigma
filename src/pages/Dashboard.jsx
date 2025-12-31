// src/pages/Dashboard.jsx
// or src/components/Dashboard.jsx

import React from 'react';
import { Link } from 'react-router-dom'; // Optional: remove if not using React Router
import { useSelector } from 'react-redux';

const Dashboard = () => {
  // Optional: Pull user data from Redux
  const user = useSelector((state) => state.auth?.user || { name: 'Sarah Johnson' });

  const stats = [
    { title: 'Overall Fluency', value: '87%', change: '+5%', icon: 'chart-line' },
    { title: 'Pronunciation Score', value: '92%', change: '+3%', icon: 'microphone' },
    { title: 'Practice Streak', value: '14 days', note: 'Personal best: 21 days', icon: 'fire' },
    { title: 'Words Mastered', value: '1,247', change: '+23', icon: 'book' },
  ];

  const achievements = [
    { name: 'Pronunciation Master', desc: 'Scored 95%+ for 5 days', icon: 'trophy' },
    { name: 'Vocabulary Builder', desc: 'Learned 100 new words', icon: 'medal' },
    { name: 'Consistency Champion', desc: '14-day practice streak', icon: 'star' },
  ];

  const pronunciationBreakdown = [
    { label: 'Vowel Sounds', percent: 85 },
    { label: 'Consonant Sounds', percent: 92 },
    { label: 'Word Stress', percent: 78 },
    { label: 'Intonation', percent: 88 },
  ];

  const improvementAreas = [
    { area: 'TH Sounds', status: 'Needs Practice', tip: 'Focus on tongue placement for "th" sounds in words like "think" and "that"' },
    { area: 'R Sounds', status: 'Improving', tip: 'Work on the American R sound in words ending with "er"' },
    { area: 'Connected Speech', status: 'Good', tip: 'Continue practicing linking words in natural speech patterns' },
  ];

  const weeklyActivity = [
    { day: 'Mon', minutes: 25, active: true },
    { day: 'Tue', minutes: 30, active: true },
    { day: 'Wed', minutes: 0, active: false },
    { day: 'Thu', minutes: 45, active: true },
    { day: 'Fri', minutes: 20, active: true },
    { day: 'Sat', minutes: 35, active: true },
    { day: 'Sun', minutes: '?', active: 'today' },
  ];

  return (
    <>
      {/* Header - Authenticated User View */}
      <header className="bg-white border-b border-neutral-200 px-6 py-4 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <i className="fa-solid fa-microphone text-2xl text-neutral-800"></i>
              <span className="text-xl font-semibold text-neutral-900">SpeakAI</span>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <Link to="/practice" className="text-neutral-700 hover:text-neutral-900 transition">
                Practice
              </Link>
              <Link to="/dashboard" className="text-neutral-900 font-medium border-b-2 border-neutral-900 pb-1">
                Dashboard
              </Link>
              <Link to="/library" className="text-neutral-700 hover:text-neutral-900 transition">
                Library
              </Link>
              <Link to="/settings" className="text-neutral-700 hover:text-neutral-900 transition">
                Settings
              </Link>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <img
                src="https://api.dicebear.com/7.x/notionists/svg?scale=200&seed=4829"
                alt="User Avatar"
                className="w-8 h-8 rounded-full border border-neutral-200"
              />
              <span className="text-neutral-700 font-medium">{user.name}</span>
            </div>
            <button className="text-neutral-700 hover:text-neutral-900 transition">
              <i className="fa-solid fa-bell text-lg"></i>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="bg-neutral-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-neutral-900 mb-2">Your Progress Dashboard</h1>
            <p className="text-neutral-600">Track your English speaking journey and achievements</p>
          </div>

          {/* Overview Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat) => (
              <div key={stat.title} className="bg-white rounded-lg p-6 border border-neutral-200 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm text-neutral-600">{stat.title}</h3>
                  <i className={`fa-solid fa-${stat.icon} text-neutral-400`}></i>
                </div>
                <div className="text-3xl font-bold text-neutral-900 mb-2">{stat.value}</div>
                {stat.change && (
                  <div className="flex items-center text-sm">
                    <span className="text-green-600 font-medium">{stat.change}</span>
                    <span className="text-neutral-500 ml-1">this week</span>
                  </div>
                )}
                {stat.note && <div className="text-sm text-neutral-500">{stat.note}</div>}
              </div>
            ))}
          </div>

          {/* Progress Chart + Achievements */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <div className="lg:col-span-2 bg-white rounded-lg p-6 border border-neutral-200 shadow-sm">
              <h3 className="text-lg font-semibold text-neutral-900 mb-6">Fluency Progress Over Time</h3>
              <div className="bg-neutral-100 rounded-lg h-64 flex items-center justify-center border border-neutral-200">
                <span className="text-neutral-600">Interactive Progress Chart (Chart.js placeholder)</span>
              </div>
              <div className="flex items-center justify-between mt-4 text-sm text-neutral-600">
                <span>Jan 2025</span>
                <span>Feb 2025</span>
                <span>Mar 2025</span>
                <span>Apr 2025</span>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 border border-neutral-200 shadow-sm">
              <h3 className="text-lg font-semibold text-neutral-900 mb-6">Recent Achievements</h3>
              <div className="space-y-4">
                {achievements.map((ach) => (
                  <div key={ach.name} className="flex items-center space-x-3 p-3 bg-neutral-50 rounded-lg">
                    <div className="w-10 h-10 bg-neutral-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <i className={`fa-solid fa-${ach.icon} text-neutral-600`}></i>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-neutral-900">{ach.name}</div>
                      <div className="text-xs text-neutral-600">{ach.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pronunciation Breakdown + Areas for Improvement */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-white rounded-lg p-6 border border-neutral-200 shadow-sm">
              <h3 className="text-lg font-semibold text-neutral-900 mb-6">Pronunciation Breakdown</h3>
              <div className="space-y-4">
                {pronunciationBreakdown.map((item) => (
                  <div key={item.label} className="flex items-center justify-between">
                    <span className="text-sm text-neutral-700">{item.label}</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-32 h-2 bg-neutral-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-neutral-800 transition-all"
                          style={{ width: `${item.percent}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-neutral-600 w-10 text-right">{item.percent}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 border border-neutral-200 shadow-sm">
              <h3 className="text-lg font-semibold text-neutral-900 mb-6">Areas for Improvement</h3>
              <div className="space-y-4">
                {improvementAreas.map((area) => (
                  <div key={area.area} className="p-4 border border-neutral-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-neutral-900">{area.area}</span>
                      <span
                        className={`text-xs px-2 py-1 rounded ${
                          area.status === 'Needs Practice'
                            ? 'bg-orange-100 text-orange-800'
                            : area.status === 'Improving'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-green-100 text-green-800'
                        }`}
                      >
                        {area.status}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-600 mb-3">{area.tip}</p>
                    <button className="text-xs bg-neutral-900 text-white px-3 py-1 rounded hover:bg-neutral-800 transition">
                      Practice Now
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Weekly Activity Summary */}
          <div className="bg-white rounded-lg p-6 border border-neutral-200 shadow-sm">
            <h3 className="text-lg font-semibold text-neutral-900 mb-6">This Week's Activity</h3>
            <div className="grid grid-cols-7 gap-4 text-center">
              {weeklyActivity.map((day) => (
                <div key={day.day}>
                  <div className="text-xs text-neutral-600 mb-2">{day.day}</div>
                  <div
                    className={`w-12 h-12 mx-auto rounded flex items-center justify-center text-xs font-medium ${
                      day.active === true
                        ? 'bg-neutral-800 text-white'
                        : day.active === false
                        ? 'bg-neutral-300 text-neutral-600'
                        : 'bg-neutral-400 text-white'
                    }`}
                  >
                    {day.minutes}
                  </div>
                  <div className="text-xs text-neutral-600 mt-1">
                    {day.active === 'today' ? 'today' : 'min'}
                  </div>
                </div>
              ))}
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

export default Dashboard;