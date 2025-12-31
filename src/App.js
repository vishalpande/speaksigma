// src/App.jsx

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';

// Import all your page components
import Home from './pages/Home';
import store from './app/Store';
import Dashboard from './pages/Dashboard';
import Practice from './pages/Practice';
import PronunciationPractice from './pages/PronunciationPractice';
import Vocabulary from './pages/Vocabulary';
import TopicGenerator from './pages/TopicGenerator';
import AccentSelection from './pages/AccentSelection';
import Settings from './pages/Settings';

const App = () => {
  return (
    <Provider store={store}>
      <Router>
        <Routes>
          {/* Public Route - Landing Page */}
          <Route element={<></>}>
            <Route path="/" element={<Home />} />
          </Route>

          {/* Authenticated Routes - With shared header/footer */}
          <Route element={<></>}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/practice" element={<Practice />} />
            <Route path="/pronunciation" element={<PronunciationPractice />} />
            <Route path="/vocabulary" element={<Vocabulary />} />
            <Route path="/topics" element={<TopicGenerator />} />
            <Route path="/accent" element={<AccentSelection />} />
            <Route path="/settings" element={<Settings />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Home />} />
        </Routes>
      </Router>
    </Provider>
  );
};

export default App;