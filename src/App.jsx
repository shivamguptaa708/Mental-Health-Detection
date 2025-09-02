import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css';
import About from './components/About';
import Hero from './components/Hero';
import LoginPage from './components/LoginPage';
import Navbar from './components/Navbar';
import Services from './components/Services';

function App() {
  return (
    <Router>
      <div className='overflow-x-hidden'>
        
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
