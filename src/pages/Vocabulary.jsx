// src/pages/Vocabulary.jsx
// or src/components/Vocabulary.jsx

import React from 'react';
import { Link } from 'react-router-dom'; // Optional: remove if not using React Router
import { useSelector } from 'react-redux';

const Vocabulary = () => {
  // Optional: Pull user data from Redux
  const user = useSelector((state) => state.auth?.user || {});

  const currentWord = {
    word: 'Eloquent',
    pronunciation: '/ˈel.ə.kwənt/',
    partOfSpeech: 'Adjective',
    level: 'Advanced',
    definition: 'Fluent or persuasive in speaking or writing; having the ability to express ideas clearly and effectively.',
  };

  const examples = [
    { sentence: 'The speaker delivered an <span class="bg-neutral-200 px-1 rounded">eloquent</span> speech that moved the entire audience to tears.', context: 'Formal Speech Context' },
    { sentence: 'Her <span class="bg-neutral-200 px-1 rounded">eloquent</span> writing style made complex ideas accessible to everyone.', context: 'Writing Context' },
    { sentence: 'The professor was known for his <span class="bg-neutral-200 px-1 rounded">eloquent</span> explanations of difficult concepts.', context: 'Academic Context' },
  ];

  const synonyms = ['articulate', 'fluent', 'persuasive', 'expressive', 'silver-tongued', 'well-spoken'];

  const practiceSentences = [
    'Create an <span class="bg-neutral-200 px-1 rounded">eloquent</span> response to the following question: "What motivates you?"',
    'Describe a time when you witnessed an <span class="bg-neutral-200 px-1 rounded">eloquent</span> presentation.',
  ];

  const categories = [
    { name: 'Business English', icon: 'briefcase', count: 24, active: true },
    { name: 'Academic', icon: 'graduation-cap', count: 18 },
    { name: 'Conversational', icon: 'comments', count: 32 },
    { name: 'Technical', icon: 'flask', count: 15 },
  ];

  const recentWords = [
    { word: 'Articulate', time: '2 hours ago', score: '92%' },
    { word: 'Profound', time: '5 hours ago', score: '88%' },
    { word: 'Meticulous', time: '1 day ago', score: '85%' },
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
              <Link to="/vocabulary" className="text-neutral-900 font-medium border-b-2 border-neutral-900 pb-1">
                Vocabulary
              </Link>
              <Link to="/practice" className="text-neutral-700 hover:text-neutral-900 transition">
                Practice
              </Link>
              <Link to="/progress" className="text-neutral-700 hover:text-neutral-900 transition">
                Progress
              </Link>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <button className="text-neutral-700 hover:text-neutral-900 transition">
              <i className="fa-solid fa-bell text-xl"></i>
            </button>
            <img
              src="https://api.dicebear.com/7.x/notionists/svg?scale=200&seed=42"
              alt="User Avatar"
              className="w-10 h-10 rounded-full border-2 border-neutral-200 object-cover"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="bg-neutral-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-neutral-900 mb-2">Vocabulary Learning</h1>
              <p className="text-neutral-600">
                Master new words with contextual examples and pronunciation practice
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button className="border border-neutral-300 bg-white px-4 py-2 rounded-lg text-neutral-700 hover:bg-neutral-50 transition flex items-center">
                <i className="fa-solid fa-filter mr-2"></i>Filter
              </button>
              <button className="bg-neutral-900 text-white px-4 py-2 rounded-lg hover:bg-neutral-800 transition flex items-center font-medium">
                <i className="fa-solid fa-plus mr-2"></i>Add Word
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column: Current Word + AI Sentences */}
            <div className="lg:col-span-2 space-y-6">
              {/* Current Word Section */}
              <div className="bg-white rounded-lg border border-neutral-200 p-8 shadow-sm">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h2 className="text-4xl font-bold text-neutral-900">{currentWord.word}</h2>
                      <button className="text-neutral-600 hover:text-neutral-900 transition">
                        <i className="fa-solid fa-volume-high text-2xl"></i>
                      </button>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-neutral-600 mb-4">
                      <span className="bg-neutral-100 px-3 py-1 rounded">{currentWord.partOfSpeech}</span>
                      <span>{currentWord.pronunciation}</span>
                      <span className="flex items-center space-x-1">
                        <i className="fa-solid fa-star text-neutral-400"></i>
                        <span>{currentWord.level}</span>
                      </span>
                    </div>
                    <p className="text-lg text-neutral-700 mb-6">{currentWord.definition}</p>
                  </div>
                  <button className="text-neutral-400 hover:text-neutral-900 transition">
                    <i className="fa-regular fa-bookmark text-2xl"></i>
                  </button>
                </div>

                {/* Contextual Examples */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm uppercase tracking-wide text-neutral-500 mb-3">
                      Contextual Examples
                    </h3>
                    <div className="space-y-4">
                      {examples.map((example, idx) => (
                        <div key={idx} className="bg-neutral-50 rounded-lg p-4 border border-neutral-200">
                          <div className="flex items-start space-x-3">
                            <div className="bg-neutral-200 w-10 h-10 rounded flex items-center justify-center flex-shrink-0 mt-1">
                              <i className="fa-solid fa-quote-left text-neutral-600"></i>
                            </div>
                            <div className="flex-1">
                              <p
                                className="text-neutral-800 mb-2"
                                dangerouslySetInnerHTML={{ __html: example.sentence }}
                              />
                              <div className="flex items-center justify-between">
                                <span className="text-xs text-neutral-500">{example.context}</span>
                                <button className="text-sm text-neutral-600 hover:text-neutral-900 transition flex items-center">
                                  <i className="fa-solid fa-volume-high mr-1"></i>Listen
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Synonyms */}
                  <div>
                    <h3 className="text-sm uppercase tracking-wide text-neutral-500 mb-3">
                      Synonyms & Related Words
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {synonyms.map((syn) => (
                        <span
                          key={syn}
                          className="bg-neutral-100 border border-neutral-200 px-3 py-2 rounded-lg text-sm text-neutral-700 hover:bg-neutral-200 cursor-pointer transition"
                        >
                          {syn}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Pronunciation Practice */}
                  <div>
                    <h3 className="text-sm uppercase tracking-wide text-neutral-500 mb-3">
                      Practice Pronunciation
                    </h3>
                    <div className="bg-neutral-50 rounded-lg p-6 border border-neutral-200">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <button className="bg-neutral-900 text-white w-12 h-12 rounded-full hover:bg-neutral-800 transition flex items-center justify-center shadow-lg">
                            <i className="fa-solid fa-microphone"></i>
                          </button>
                          <div>
                            <div className="text-sm font-medium text-neutral-900 mb-1">
                              Record Your Pronunciation
                            </div>
                            <div className="text-xs text-neutral-500">Click to start recording</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-neutral-900 mb-1">--</div>
                          <div className="text-xs text-neutral-500">Accuracy Score</div>
                        </div>
                      </div>
                      <div className="bg-neutral-200 h-16 rounded flex items-center justify-center">
                        <span className="text-neutral-600 text-sm">Waveform visualization</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Navigation Buttons */}
                <div className="flex items-center justify-between mt-8 pt-6 border-t border-neutral-200">
                  <button className="flex items-center space-x-2 text-neutral-700 hover:text-neutral-900 transition">
                    <i className="fa-solid fa-chevron-left"></i>
                    <span>Previous Word</span>
                  </button>
                  <button className="bg-neutral-900 text-white px-6 py-3 rounded-lg hover:bg-neutral-800 transition font-medium flex items-center">
                    <i className="fa-solid fa-check mr-2"></i>Mark as Learned
                  </button>
                  <button className="flex items-center space-x-2 text-neutral-700 hover:text-neutral-900 transition">
                    <span>Next Word</span>
                    <i className="fa-solid fa-chevron-right"></i>
                  </button>
                </div>
              </div>

              {/* AI-Generated Practice Sentences */}
              <div className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-neutral-900">AI-Generated Practice Sentences</h3>
                  <button className="text-neutral-600 hover:text-neutral-900 text-sm transition flex items-center">
                    <i className="fa-solid fa-rotate-right mr-2"></i>Generate New
                  </button>
                </div>
                <div className="space-y-3">
                  {practiceSentences.map((sentence, idx) => (
                    <div key={idx} className="bg-neutral-50 rounded p-4 border border-neutral-200">
                      <p
                        className="text-neutral-800 mb-2"
                        dangerouslySetInnerHTML={{ __html: sentence }}
                      />
                      <button className="text-sm text-neutral-600 hover:text-neutral-900 transition flex items-center">
                        <i className="fa-solid fa-microphone mr-1"></i>Practice Speaking
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Today's Progress */}
              <div className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-neutral-900 mb-4">Today's Progress</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-neutral-600">Words Learned</span>
                      <span className="font-medium text-neutral-900">8/10</span>
                    </div>
                    <div className="bg-neutral-200 h-2 rounded-full overflow-hidden">
                      <div className="bg-neutral-800 h-full w-[80%] transition-all"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-neutral-600">Practice Time</span>
                      <span className="font-medium text-neutral-900">23 min</span>
                    </div>
                    <div className="bg-neutral-200 h-2 rounded-full overflow-hidden">
                      <div className="bg-neutral-800 h-full w-[60%] transition-all"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-neutral-600">Pronunciation Score</span>
                      <span className="font-medium text-neutral-900">87%</span>
                    </div>
                    <div className="bg-neutral-200 h-2 rounded-full overflow-hidden">
                      <div className="bg-neutral-800 h-full w-[87%] transition-all"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Word Categories */}
              <div className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-neutral-900 mb-4">Word Categories</h3>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.name}
                      className={`w-full text-left p-3 rounded-lg flex items-center justify-between transition ${
                        cat.active
                          ? 'bg-neutral-900 text-white'
                          : 'bg-neutral-50 border border-neutral-200 hover:bg-neutral-100'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <i className={`fa-solid fa-${cat.icon}`}></i>
                        <span>{cat.name}</span>
                      </div>
                      <span className={`text-sm ${cat.active ? '' : 'text-neutral-600'}`}>
                        {cat.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Recently Studied */}
              <div className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-neutral-900 mb-4">Recently Studied</h3>
                <div className="space-y-3">
                  {recentWords.map((word) => (
                    <div key={word.word} className="flex items-center justify-between p-3 bg-neutral-50 rounded border border-neutral-200">
                      <div>
                        <div className="font-medium text-neutral-900">{word.word}</div>
                        <div className="text-xs text-neutral-500">{word.time}</div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-neutral-600">{word.score}</span>
                        <i className="fa-solid fa-check-circle text-neutral-400"></i>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Learning Tip */}
              <div className="bg-neutral-900 text-white rounded-lg p-6">
                <div className="flex items-start space-x-3">
                  <i className="fa-solid fa-lightbulb text-xl mt-0.5"></i>
                  <div>
                    <h4 className="font-semibold mb-2">Learning Tip</h4>
                    <p className="text-sm text-neutral-300">
                      Practice using new words in different contexts to improve retention. Try creating your own sentences!
                    </p>
                  </div>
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
                  <li><a href="#" className="hover:text-neutral-900 transition">Pricing</a></li>
                  <li><a href="#" className="hover:text-neutral-900 transition">API</a></li>
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-neutral-200 pt-8 text-center text-sm text-neutral-600">
            <p>© 2025 SpeakAI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Vocabulary;