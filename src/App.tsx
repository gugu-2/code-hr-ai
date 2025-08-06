import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Users, BarChart3, Calendar, FileText, MessageSquare, User } from 'lucide-react';

// Components
import Dashboard from './components/Dashboard';
import Employees from './components/Employees';
import Projects from './components/Projects';
import Recruitment from './components/Recruitment';
import Performance from './components/Performance';
import Communication from './components/Communication';
import AIEvaluation from './components/AIEvaluation';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="min-h-screen bg-gray-50">
          {/* Navigation */}
          <nav className="fixed top-0 left-0 h-screen w-64 bg-white shadow-lg">
            <div className="p-6">
              <h1 className="text-2xl font-bold text-gray-800">HR AI Assistant</h1>
            </div>
            <ul className="space-y-2 p-4">
              <NavItem icon={<BarChart3 />} to="/" label="Dashboard" />
              <NavItem icon={<Users />} to="/employees" label="Employees" />
              <NavItem icon={<FileText />} to="/projects" label="Projects" />
              <NavItem icon={<Calendar />} to="/recruitment" label="Recruitment" />
              <NavItem icon={<BarChart3 />} to="/performance" label="Performance" />
              <NavItem icon={<MessageSquare />} to="/communication" label="Communication" />
              <NavItem icon={<User />} to="/ai-evaluation" label="AI Evaluation" />
            </ul>
          </nav>

          {/* Main Content */}
          <div className="ml-64 p-8">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/employees" element={<Employees />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/recruitment" element={<Recruitment />} />
              <Route path="/performance" element={<Performance />} />
              <Route path="/communication" element={<Communication />} />
              <Route path="/ai-evaluation" element={<AIEvaluation />} />
            </Routes>
          </div>
        </div>
      </Router>
    </QueryClientProvider>
  );
}

interface NavItemProps {
  icon: React.ReactNode;
  to: string;
  label: string;
}

function NavItem({ icon, to, label }: NavItemProps) {
  return (
    <li>
      <a
        href={to}
        className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-100 text-gray-700 hover:text-gray-900"
      >
        {icon}
        <span>{label}</span>
      </a>
    </li>
  );
}

export default App;