import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import PageLayout from './layout/PageLayout';

// Pages
import Dashboard from './pages/Dashboard';
import ParentDash from './pages/ParentDash';
import ProgressDash from './pages/ProgressDash';
import Planner from './pages/Planner';
import Hub from './pages/Hub';
import Profiles from './pages/Profiles';
import Messages from './pages/Messages';
import Resources from './pages/Resources';
import Settings from './pages/Settings';
import Report from './pages/Report';
import Landing from './pages/Landing';
import Login from './pages/Login';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        
        <Route element={<PageLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/planner" element={<Planner />} />
          <Route path="/hub" element={<Hub />} />
          <Route path="/profiles" element={<Profiles />} />
          <Route path="/parent" element={<ParentDash />} />
          <Route path="/progress" element={<ProgressDash />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/report" element={<Report />} />
        </Route>
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
