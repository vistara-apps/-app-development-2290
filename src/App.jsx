import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CreateICO from './pages/CreateICO';
import ICODetails from './pages/ICODetails';
import Dashboard from './pages/Dashboard';
import Staking from './pages/Staking';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-bg">
        <Navbar />
        <main className="container mx-auto max-w-6xl px-5">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/create" element={<CreateICO />} />
            <Route path="/ico/:id" element={<ICODetails />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/staking" element={<Staking />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;