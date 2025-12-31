// src/pages/Settings.jsx
// or src/components/Settings.jsx

import React from 'react';
import { Link } from 'react-router-dom'; // Optional: remove if not using React Router
import { useSelector } from 'react-redux';

const Settings = () => {
  // Optional: Pull user data from Redux
  const user = useSelector((state) => state.auth?.user || { name: 'Sarah Johnson' });

  const sidebarItems = [
    { name: 'Account', icon: 'user', active: true },
    { name: 'Voice & Audio', icon: 'microphone' },
    { name: 'Language & Accent', icon: 'globe' },
    { name: 'Notifications', icon: 'bell' },
    { name: 'Privacy & Security', icon: 'shield' },
    { name: 'Billing', icon: 'credit-card' },
    { name: 'Appearance', icon: 'palette' },
    { name: 'Preferences', icon: 'sliders' },
  ];

  const learningGoals = [
    'Improve pronunciation accuracy',
    'Increase speaking fluency',
    'Expand vocabulary',
    'Business communication',
  ];

  const activeSessions = [
    { device: 'Chrome on Windows', location: 'New York, USA', time: 'Active now', current: true },
    { device: 'Safari on iPhone', location: 'New York, USA', time: '2 hours ago', current: false },
    { device: 'Chrome on iPad', location: 'New York, USA', time: 'Yesterday', current: false },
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
              <Link to="/dashboard" className="text-neutral-700 hover:text-neutral-900 transition">
                Dashboard
              </Link>
              <Link to="/practice" className="text-neutral-700 hover:text-neutral-900 transition">
                Practice
              </Link>
              <Link to="/progress" className="text-neutral-700 hover:text-neutral-900 transition">
                Progress
              </Link>
              <Link to="/settings" className="text-neutral-900 font-medium border-b-2 border-neutral-900 pb-1">
                Settings
              </Link>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <button className="text-neutral-700 hover:text-neutral-900 transition">
              <i className="fa-regular fa-bell text-xl"></i>
            </button>
            <img
              src="https://api.dicebear.com/7.x/notionists/svg?scale=200&seed=8472"
              alt="User Avatar"
              className="w-10 h-10 rounded-full object-cover"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="bg-neutral-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-neutral-900 mb-2">Settings</h1>
            <p className="text-neutral-600">Manage your account and application preferences</p>
          </div>

          <div className="grid grid-cols-12 gap-6">
            {/* Sidebar */}
            <div className="col-span-3">
              <div className="bg-white rounded-lg border border-neutral-200 p-4 shadow-sm">
                <nav className="space-y-1">
                  {sidebarItems.map((item) => (
                    <Link
                      key={item.name}
                      to="#"
                      className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                        item.active
                          ? 'bg-neutral-100 text-neutral-900 font-medium'
                          : 'text-neutral-600 hover:bg-neutral-50'
                      }`}
                    >
                      <i className={`fa-solid fa-${item.icon} w-5`}></i>
                      <span>{item.name}</span>
                    </Link>
                  ))}
                </nav>
              </div>
            </div>

            {/* Content Area */}
            <div className="col-span-9 space-y-6">
              {/* Profile Information */}
              <section className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                <h2 className="text-xl font-semibold text-neutral-900 mb-6">Profile Information</h2>
                <div className="flex items-start space-x-6 mb-6">
                  <img
                    src="https://api.dicebear.com/7.x/notionists/svg?scale=200&seed=8472"
                    alt="Profile"
                    className="w-24 h-24 rounded-full object-cover flex-shrink-0"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <button className="px-4 py-2 border border-neutral-300 rounded-lg text-neutral-700 hover:bg-neutral-50 transition">
                        Change Photo
                      </button>
                      <button className="px-4 py-2 text-neutral-600 hover:text-neutral-900 transition">
                        Remove
                      </button>
                    </div>
                    <p className="text-sm text-neutral-500">JPG, PNG or GIF. Max size 5MB</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">First Name</label>
                    <input
                      type="text"
                      defaultValue="Sarah"
                      className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">Last Name</label>
                    <input
                      type="text"
                      defaultValue="Johnson"
                      className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-neutral-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    defaultValue="sarah.johnson@email.com"
                    className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-neutral-700 mb-2">Bio</label>
                  <textarea
                    rows="3"
                    className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900 resize-none"
                    placeholder="Tell us about yourself..."
                  />
                </div>

                <div className="flex justify-end space-x-3">
                  <button className="px-6 py-2 border border-neutral-300 rounded-lg text-neutral-700 hover:bg-neutral-50 transition">
                    Cancel
                  </button>
                  <button className="px-6 py-2 bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition font-medium">
                    Save Changes
                  </button>
                </div>
              </section>

              {/* Change Password */}
              <section className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                <h2 className="text-xl font-semibold text-neutral-900 mb-6">Change Password</h2>
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">Current Password</label>
                    <input
                      type="password"
                      className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">New Password</label>
                    <input
                      type="password"
                      className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">Confirm New Password</label>
                    <input
                      type="password"
                      className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
                    />
                  </div>
                </div>
                <div className="flex justify-end">
                  <button className="px-6 py-2 bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition font-medium">
                    Update Password
                  </button>
                </div>
              </section>

              {/* Learning Preferences */}
              <section className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                <h2 className="text-xl font-semibold text-neutral-900 mb-6">Learning Preferences</h2>
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">Native Language</label>
                    <select className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900">
                      <option>Spanish</option>
                      <option>French</option>
                      <option>German</option>
                      <option>Mandarin</option>
                      <option>Japanese</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">Current English Level</label>
                    <select className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900">
                      <option>Beginner (A1-A2)</option>
                      <option>Intermediate (B1-B2)</option>
                      <option selected>Advanced (C1-C2)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">Learning Goals</label>
                    <div className="space-y-2">
                      {learningGoals.map((goal) => (
                        <label key={goal} className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="w-4 h-4 border-neutral-300 rounded focus:ring-neutral-900"
                          />
                          <span className="text-neutral-700">{goal}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      Daily Practice Goal (minutes)
                    </label>
                    <input
                      type="number"
                      defaultValue="30"
                      className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
                    />
                  </div>
                </div>
                <div className="flex justify-end">
                  <button className="px-6 py-2 bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition font-medium">
                    Save Preferences
                  </button>
                </div>
              </section>

              {/* Active Sessions */}
              <section className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                <h2 className="text-xl font-semibold text-neutral-900 mb-6">Active Sessions</h2>
                <div className="space-y-4">
                  {activeSessions.map((session) => (
                    <div
                      key={session.device}
                      className="flex items-center justify-between p-4 border border-neutral-200 rounded-lg"
                    >
                      <div className="flex items-center space-x-4">
                        <i
                          className={`fa-solid fa-${
                            session.device.includes('Windows')
                              ? 'desktop'
                              : session.device.includes('iPhone')
                              ? 'mobile'
                              : 'tablet'
                          } text-2xl text-neutral-600`}
                        ></i>
                        <div>
                          <div className="font-medium text-neutral-900">{session.device}</div>
                          <div className="text-sm text-neutral-600">
                            {session.location} • {session.time}
                          </div>
                        </div>
                      </div>
                      {session.current ? (
                        <span className="px-3 py-1 bg-neutral-100 text-neutral-700 text-sm rounded">
                          Current
                        </span>
                      ) : (
                        <button className="text-neutral-600 hover:text-neutral-900 transition">
                          Revoke
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* Danger Zone */}
              <section className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                <h2 className="text-xl font-medium text-neutral-700 mb-4">Danger Zone</h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
                    <div>
                      <div className="font-medium text-neutral-900 mb-1">Export Your Data</div>
                      <div className="text-sm text-neutral-600">Download all your learning data and progress</div>
                    </div>
                    <button className="px-4 py-2 border border-neutral-300 rounded-lg text-neutral-700 hover:bg-neutral-50 transition">
                      Export
                    </button>
                  </div>
                  <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
                    <div>
                      <div className="font-medium text-neutral-900 mb-1">Deactivate Account</div>
                      <div className="text-sm text-neutral-600">Temporarily disable your account</div>
                    </div>
                    <button className="px-4 py-2 border border-neutral-300 rounded-lg text-neutral-700 hover:bg-neutral-50 transition">
                      Deactivate
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-neutral-900 mb-1">Delete Account</div>
                      <div className="text-sm text-neutral-600">Permanently delete your account and all data</div>
                    </div>
                    <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition">
                      Delete
                    </button>
                  </div>
                </div>
              </section>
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

export default Settings;