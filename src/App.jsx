import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';

// Components
import Navbar from './components/Navbar';

const App = () => {
  return (
    <Router>
      <Navbar />
    </Router>
  );
};

export default App;
