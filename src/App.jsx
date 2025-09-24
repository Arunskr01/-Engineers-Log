import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import SiteDetail from './pages/SiteDetail';
import CalendarPage from './pages/CalendarPage';
import { SiteProvider } from './context/SiteContext';

const App = () => {
  return (
    <SiteProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/site/:id" element={<SiteDetail />} />
          <Route path="/site/:id/calendar" element={<CalendarPage />} />
        </Routes>
      </Router>
    </SiteProvider>
  );
};

export default App;
