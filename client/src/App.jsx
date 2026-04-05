import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';

export default function App() {
  return (
    <div className="noise-overlay min-h-screen bg-black">
      <Navbar />
      <Dashboard />
    </div>
  );
}
