// src/pages/TopicGenerator.jsx
// or src/components/TopicGenerator.jsx

import React from 'react';
import { Link } from 'react-router-dom'; // Optional: remove if not using React Router
import { useSelector } from 'react-redux';

const TopicGenerator = () => {
  // Optional: Pull user data from Redux
  const user = useSelector((state) => state.auth?.user || {});

  const generatedTopics = [
    {
      title: 'Quarterly Sales Presentation',
      difficulty: 'Advanced',
      description: 'Practice presenting quarterly sales results to stakeholders. Focus on clear articulation of numbers, persuasive language, and professional terminology.',
      duration: '8-10 min',
      phrases: '45 key phrases',
      imagePlaceholder: 'Business Meeting Scene',
    },
    {
      title: 'Product Launch Demo',
      difficulty: 'Advanced',
      description: 'Demonstrate a new software product to potential investors. Practice technical vocabulary, enthusiasm, and clear explanation of complex features.',
      duration: '10-12 min',
      phrases: '52 key phrases',
      imagePlaceholder: 'Tech Conference Setting',
    },
    {
      title: 'Professional Networking Introduction',
      difficulty: 'Advanced',
      description: 'Introduce yourself and your work at a professional networking event. Practice elevator pitches, small talk, and making memorable impressions.',
      duration: '5-7 min',
      phrases: '38 key phrases',
      imagePlaceholder: 'Networking Event',
    },
    {
      title: 'Strategic Planning Discussion',
      difficulty: 'Advanced',
      description: 'Lead a strategic planning discussion with your team. Focus on facilitating dialogue, expressing opinions diplomatically, and summarizing key points.',
      duration: '12-15 min',
      phrases: '60 key phrases',
      imagePlaceholder: 'Team Discussion Room',
    },
    {
      title: 'Client Negotiation Meeting',
      difficulty: 'Advanced',
      description: 'Negotiate contract terms with a potential client. Practice persuasive language, active listening responses, and professional objection handling.',
      duration: '10-12 min',
      phrases: '48 key phrases',
      imagePlaceholder: 'Client Meeting Office',
    },
  ];

  const quickTemplates = [
    { name: 'Business Topics', desc: 'Professional scenarios' },
    { name: 'Travel & Leisure', desc: 'Tourism conversations' },
    { name: 'Academic', desc: 'Educational discussions' },
    { name: 'Daily Life', desc: 'Everyday situations' },
    { name: 'Technical', desc: 'Industry-specific topics' },
  ];

  const recentGenerations = [
    { title: 'Business presentations', details: '5 topics • 2 hours ago' },
    { title: 'Job interviews', details: '3 topics • Yesterday' },
    { title: 'Travel scenarios', details: '10 topics • 3 days ago' },
  ];

  return (
    <>
      {/* Header */}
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
            <button className="text-neutral-700 hover:text-neutral-900 transition">
              <i className="fa-solid fa-bell text-xl"></i>
            </button>
            <img
              src="https://api.dicebear.com/7.x/notionists/svg?scale=200&seed=847291"
              alt="User Avatar"
              className="w-10 h-10 rounded-full border border-neutral-200 object-cover"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="bg-neutral-50 min-h-screen">
        <section className="px-6 py-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-neutral-900 mb-2">Smart Topic Generator</h1>
              <p className="text-neutral-600">
                Generate personalized practice topics and images based on your interests and learning goals
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column: Input + Results */}
              <div className="lg:col-span-2 space-y-6">
                {/* Input Section */}
                <div className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                  <h2 className="text-xl font-semibold text-neutral-900 mb-4">
                    Describe Your Practice Preferences
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        What would you like to practice?
                      </label>
                      <textarea
                        className="w-full border border-neutral-300 rounded-lg p-3 h-24 resize-none focus:outline-none focus:ring-2 focus:ring-neutral-400"
                        placeholder="E.g., Business presentations, Travel conversations, Job interviews, Daily small talk..."
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-2">
                          Difficulty Level
                        </label>
                        <select className="w-full border border-neutral-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-neutral-400">
                          <option>Beginner</option>
                          <option>Intermediate</option>
                          <option selected>Advanced</option>
                          <option>Expert</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-2">
                          Number of Topics
                        </label>
                        <select className="w-full border border-neutral-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-neutral-400">
                          <option>3 topics</option>
                          <option selected>5 topics</option>
                          <option>10 topics</option>
                          <option>15 topics</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        Focus Areas (Optional)
                      </label>
                      <div className="flex flex-wrap gap-2">
                        <button className="px-4 py-2 bg-neutral-900 text-white rounded-lg text-sm font-medium">
                          Pronunciation
                        </button>
                        {['Vocabulary', 'Grammar', 'Fluency', 'Intonation'].map((area) => (
                          <button
                            key={area}
                            className="px-4 py-2 bg-neutral-100 text-neutral-700 rounded-lg text-sm border border-neutral-300 hover:bg-neutral-200 transition"
                          >
                            {area}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        Include Visual Prompts
                      </label>
                      <div className="flex items-center space-x-6">
                        <label className="flex items-center space-x-2 cursor-pointer">
                          <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-neutral-300" />
                          <span className="text-sm text-neutral-700">Generate images</span>
                        </label>
                        <label className="flex items-center space-x-2 cursor-pointer">
                          <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-neutral-300" />
                          <span className="text-sm text-neutral-700">Add scenario descriptions</span>
                        </label>
                      </div>
                    </div>

                    <button className="w-full bg-neutral-900 text-white py-3 rounded-lg hover:bg-neutral-800 transition flex items-center justify-center space-x-2 font-medium">
                      <i className="fa-solid fa-wand-magic-sparkles"></i>
                      <span>Generate Topics</span>
                    </button>
                  </div>
                </div>

                {/* Results Section */}
                <div className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold text-neutral-900">Generated Topics</h2>
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-neutral-600 hover:text-neutral-900 transition">
                        <i className="fa-solid fa-rotate-right"></i>
                      </button>
                      <button className="p-2 text-neutral-600 hover:text-neutral-900 transition">
                        <i className="fa-solid fa-download"></i>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {generatedTopics.map((topic, idx) => (
                      <div
                        key={idx}
                        className="border border-neutral-200 rounded-lg p-4 hover:border-neutral-400 transition cursor-pointer"
                      >
                        <div className="flex gap-4">
                          <div className="bg-neutral-200 rounded-lg w-32 h-32 flex-shrink-0 flex items-center justify-center">
                            <span className="text-neutral-600 text-xs text-center px-2">
                              {topic.imagePlaceholder}
                            </span>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <h3 className="text-lg font-medium text-neutral-900">{topic.title}</h3>
                              <span className="px-2 py-1 bg-neutral-100 text-neutral-700 text-xs rounded">
                                {topic.difficulty}
                              </span>
                            </div>
                            <p className="text-sm text-neutral-600 mb-3">{topic.description}</p>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-4 text-xs text-neutral-500">
                                <span>
                                  <i className="fa-solid fa-clock mr-1"></i>
                                  {topic.duration}
                                </span>
                                <span>
                                  <i className="fa-solid fa-book mr-1"></i>
                                  {topic.phrases}
                                </span>
                              </div>
                              <button className="px-4 py-2 bg-neutral-900 text-white text-sm rounded hover:bg-neutral-800 transition font-medium">
                                Start Practice
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Sidebar */}
              <div className="space-y-6">
                {/* Quick Templates */}
                <div className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-neutral-900 mb-4">Quick Templates</h3>
                  <div className="space-y-2">
                    {quickTemplates.map((template) => (
                      <button
                        key={template.name}
                        className="w-full text-left p-3 bg-neutral-50 rounded border border-neutral-200 hover:bg-neutral-100 hover:border-neutral-400 transition"
                      >
                        <div className="text-sm font-medium text-neutral-900 mb-1">{template.name}</div>
                        <div className="text-xs text-neutral-600">{template.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Recent Generations */}
                <div className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-neutral-900 mb-4">Recent Generations</h3>
                  <div className="space-y-3">
                    {recentGenerations.map((gen) => (
                      <div key={gen.title} className="p-3 bg-neutral-50 rounded border border-neutral-200">
                        <div className="text-sm font-medium text-neutral-900 mb-1">{gen.title}</div>
                        <div className="text-xs text-neutral-500">{gen.details}</div>
                      </div>
                    ))}
                  </div>
                  <button className="w-full mt-4 text-sm text-neutral-700 hover:text-neutral-900 transition">
                    View all history
                  </button>
                </div>

                {/* Pro Tips */}
                <div className="bg-neutral-50 rounded-lg border border-neutral-200 p-6">
                  <div className="flex items-start space-x-3">
                    <i className="fa-solid fa-lightbulb text-neutral-700 text-xl mt-1"></i>
                    <div>
                      <h4 className="text-sm font-semibold text-neutral-900 mb-2">Pro Tips</h4>
                      <ul className="text-xs text-neutral-600 space-y-2 list-disc list-inside">
                        <li>Be specific about your interests for better results</li>
                        <li>Start with easier topics to build confidence</li>
                        <li>Use visual prompts for immersive practice</li>
                        <li>Save favorite topics for later practice</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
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

export default TopicGenerator;