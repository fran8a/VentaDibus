import { BrowserRouter as Router, Navigate, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import HeroPage from './pages/HeroPage';
import MisDibujos from './pages/MisDibujos';
import ComoAdquirir from './pages/ComoAdquirir';
import Precios from './pages/Precios';
import QuienSoy from './pages/QuienSoy';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HeroPage />} />
            <Route path="/dibujos" element={<MisDibujos />} />
            <Route path="/como-adquirir" element={<ComoAdquirir />} />
            <Route path="/precios" element={<Precios />} />
            <Route path="/quien-soy" element={<QuienSoy />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
