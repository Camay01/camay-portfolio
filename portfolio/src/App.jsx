import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import About1 from './pages/About/About1';
import CustomCursor from './components/CustomCursor';

function App() {
  useEffect(() => {
    // Force scroll to top on page refresh
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <Router>
      <CustomCursor />
      <div className="w-full bg-[#1f1f1f] dark">
        <Routes>
          <Route path="/" element={
            <div className="scroll-smooth">
              <Home />
              <About />
              <About1 />
            </div>
          } />
          {/* Fallback routes */}
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/about1" element={<About1 />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
