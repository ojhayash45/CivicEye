import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { IssueProvider } from './context/IssueContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ReportIssue from './pages/ReportIssue';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';

export default function App() {
  return (
    <ThemeProvider>
      <IssueProvider>
        <Router>
          <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300">
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/report" element={<ReportIssue />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/analytics" element={<Analytics />} />
              </Routes>
            </main>
            <footer className="py-10 border-t border-slate-200 dark:border-slate-800 mt-20">
              <div className="max-w-7xl mx-auto px-4 text-center">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  &copy; {new Date().getFullYear()} AI CivicEye. Smart City Infrastructure Monitoring.
                </p>
              </div>
            </footer>
          </div>
        </Router>
      </IssueProvider>
    </ThemeProvider>
  );
}
