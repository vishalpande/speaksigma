// src/pages/Home.jsx or src/components/Home.jsx

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { loginSuccess, logout } from '../features/auth/authSlice';

const Home = () => {
  // derive authentication from auth.status
  const isAuthenticated = useSelector((state) => state.auth?.status === 'authenticated');
  // debug logs removed
  const dispatch = useDispatch();

  const handleAuthToggle = () => {
    if (isAuthenticated) {
      dispatch(logout());
    } else {
      // example payload — replace with real login flow
      dispatch(loginSuccess({ user: { name: 'Demo User' }, token: 'demo-token' }));
    }
  };

  const features = [
    {
      icon: 'fa-chart-line',
      title: 'Pronunciation Scoring',
      description: 'Advanced AI analysis provides real-time pronunciation accuracy scores and detailed feedback on phonemes.',
    },
    {
      icon: 'fa-robot',
      title: 'AI Speaking Coach',
      description: 'Personalized coaching sessions with intelligent conversation partners adapted to your skill level.',
    },
    {
      icon: 'fa-image',
      title: 'Smart Topic Generator',
      description: 'AI-generated conversation topics and scenarios tailored to your interests and learning goals.',
    },
    {
      icon: 'fa-brain',
      title: 'Word Intelligence',
      description: 'Advanced vocabulary tracking with contextual usage patterns and personalized word recommendations.',
    },
    {
      icon: 'fa-gauge-high',
      title: 'Progress Dashboard',
      description: 'Comprehensive analytics and insights into your speaking improvement journey with detailed metrics.',
    },
    {
      icon: 'fa-globe',
      title: 'Accent Selection',
      description: 'Choose from multiple English accents and dialects to match your target pronunciation goals.',
    },
  ];

  return (
    <>
      {/* Header */}
      <header className="bg-white border-b border-neutral-200 px-6 py-4 sticky top-0 z-50">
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
                <Link to="/dashboard" className="text-neutral-700 hover:text-neutral-900 transition">
                  Progress
                </Link>
                <Link to="/vocabulary" className="text-neutral-700 hover:text-neutral-900 transition">
                  Library
                </Link>
              </nav>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={handleAuthToggle}
              className="text-neutral-700 hover:text-neutral-900 font-medium"
            >
              {isAuthenticated ? 'Sign Out' : 'Sign In'}
            </button>
            <button className="bg-neutral-900 text-white px-4 py-2 rounded-lg hover:bg-neutral-800 transition font-medium">
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="bg-white">
        {/* Hero Section */}
        <section className="px-6 py-20 h-[600px] flex items-center">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-5xl font-bold text-neutral-900 mb-6">
              Master English Speaking with AI-Powered Coaching
            </h1>
            <p className="text-xl text-neutral-600 mb-8 max-w-3xl mx-auto">
              Advanced pronunciation scoring, personalized feedback, and intelligent conversation practice to
              accelerate your English fluency journey.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <button className="bg-neutral-900 text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-neutral-800 transition">
                Start Free Trial
              </button>
              <button className="border border-neutral-300 text-neutral-700 px-8 py-4 rounded-lg text-lg font-medium hover:bg-neutral-50 transition">
                Watch Demo
              </button>
            </div>
            <div className="bg-neutral-200 rounded-lg h-80 flex items-center justify-center mx-auto max-w-5xl">
              <span className="text-neutral-600 text-lg">Hero Demo Video/Animation</span>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="px-6 py-16 bg-neutral-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-neutral-900 text-center mb-12">
              Powerful Features for Accelerated Learning
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white p-8 rounded-lg border border-neutral-200 hover:shadow-lg transition"
                >
                  <i className={`fa-solid ${feature.icon} text-3xl text-neutral-700 mb-4`}></i>
                  <h3 className="text-xl font-semibold text-neutral-900 mb-3">{feature.title}</h3>
                  <p className="text-neutral-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Dashboard Preview */}
        <section className="px-6 py-16">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-neutral-900 text-center mb-12">Your Learning Hub</h2>
            <div className="bg-neutral-100 rounded-lg p-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                  <div className="bg-white rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-neutral-900 mb-4">
                      Today's Practice Session
                    </h3>
                    <div className="bg-neutral-200 rounded h-48 flex items-center justify-center">
                      <span className="text-neutral-600">Interactive Speaking Interface</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white rounded-lg p-4 text-center">
                      <h4 className="text-neutral-900 mb-2">Fluency Score</h4>
                      <div className="text-3xl font-bold text-neutral-700">85%</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 text-center">
                      <h4 className="text-neutral-900 mb-2">Words Practiced</h4>
                      <div className="text-3xl font-bold text-neutral-700">247</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-white rounded-lg p-4">
                    <h4 className="text-neutral-900 font-semibold mb-3">Quick Actions</h4>
                    <div className="space-y-2">
                      <Link to="/practice" className="w-full text-left p-3 bg-neutral-50 rounded border hover:bg-neutral-100 transition flex items-center">
                        <i className="fa-solid fa-microphone mr-3"></i>
                        Start Practice
                      </Link>
                      <Link to="/dashboard#progress" className="w-full text-left p-3 bg-neutral-50 rounded border hover:bg-neutral-100 transition flex items-center">
                        <i className="fa-solid fa-chart-bar mr-3"></i>
                        View Progress
                      </Link>
                      <Link to="/vocabulary" className="w-full text-left p-3 bg-neutral-50 rounded border hover:bg-neutral-100 transition flex items-center">
                        <i className="fa-solid fa-book mr-3"></i>
                        Word Library
                      </Link>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-4">
                    <h4 className="text-neutral-900 font-semibold mb-3">Recent Activity</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-neutral-400 rounded-full"></div>
                        <span className="text-neutral-600">Completed pronunciation drill</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-neutral-400 rounded-full"></div>
                        <span className="text-neutral-600">Added 5 new words</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-neutral-400 rounded-full"></div>
                        <span className="text-neutral-600">Improved fluency by 3%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-6 py-16 bg-neutral-900">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-6">
              Ready to Transform Your English Speaking?
            </h2>
            <p className="text-xl text-neutral-300 mb-8">
              Join thousands of learners who have improved their pronunciation and fluency with our AI-powered
              platform.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="bg-white text-neutral-900 px-8 py-4 rounded-lg text-lg font-medium hover:bg-neutral-100 transition">
                Start Free Trial
              </button>
              <button className="border border-neutral-600 text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-neutral-800 transition">
                Schedule Demo
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-neutral-200 px-6 py-12">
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
            <div>
              <h4 className="font-semibold text-neutral-900 mb-3">Product</h4>
              <ul className="space-y-2 text-sm text-neutral-600">
                <li><a href="#" className="hover:text-neutral-900">Features</a></li>
                <li><a href="#" className="hover:text-neutral-900">Pricing</a></li>
                <li><a href="#" className="hover:text-neutral-900">API</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-neutral-900 mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-neutral-600">
                <li><a href="#" className="hover:text-neutral-900">About</a></li>
                <li><a href="#" className="hover:text-neutral-900">Blog</a></li>
                <li><a href="#" className="hover:text-neutral-900">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-neutral-900 mb-3">Support</h4>
              <ul className="space-y-2 text-sm text-neutral-600">
                <li><a href="#" className="hover:text-neutral-900">Help Center</a></li>
                <li><a href="#" className="hover:text-neutral-900">Contact</a></li>
                <li><a href="#" className="hover:text-neutral-900">Privacy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-neutral-200 pt-8 text-center text-sm text-neutral-600">
            <p>&copy; 2025 SpeakAI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Home;