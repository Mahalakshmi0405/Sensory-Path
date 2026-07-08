import { useContext, useState } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import Card from '../components/Card';
import Button from '../components/Button';
import { FaMoon, FaSun, FaGlobe, FaUniversalAccess, FaBell, FaUserCircle } from 'react-icons/fa';

export default function Settings() {
  const { isDark, toggleTheme } = useContext(ThemeContext);
  
  const [settings, setSettings] = useState({
    notifications: true,
    emailUpdates: false,
    largeText: false,
    highContrast: false,
    simpleIcons: true,
  });

  const toggle = (key) => setSettings(s => ({ ...s, [key]: !s[key] }));

  const ToggleSwitch = ({ checked, onChange }) => (
    <button 
      onClick={onChange}
      className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ease-in-out ${checked ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-600'}`}
    >
      <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${checked ? 'translate-x-6' : 'translate-x-0'}`}></div>
    </button>
  );

  const Section = ({ title, icon: Icon, children }) => (
    <Card className="mb-6">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100 dark:border-slate-800">
        <Icon className="text-xl text-primary" />
        <h2 className="text-lg font-bold">{title}</h2>
      </div>
      <div className="space-y-6">
        {children}
      </div>
    </Card>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-2">Settings</h1>
        <p className="text-slate-500 dark:text-slate-400">Manage your account preferences and application settings.</p>
      </div>

      <Section title="Appearance" icon={isDark ? FaMoon : FaSun}>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-slate-800 dark:text-slate-100">Dark Mode</p>
            <p className="text-sm text-slate-500">Toggle dark theme for the application</p>
          </div>
          <ToggleSwitch checked={isDark} onChange={toggleTheme} />
        </div>
      </Section>

      <Section title="Accessibility Options" icon={FaUniversalAccess}>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-slate-800 dark:text-slate-100">Large Text</p>
            <p className="text-sm text-slate-500">Increase base font size for better readability</p>
          </div>
          <ToggleSwitch checked={settings.largeText} onChange={() => toggle('largeText')} />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-slate-800 dark:text-slate-100">High Contrast</p>
            <p className="text-sm text-slate-500">Increase contrast of text and interactive elements</p>
          </div>
          <ToggleSwitch checked={settings.highContrast} onChange={() => toggle('highContrast')} />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-slate-800 dark:text-slate-100">Simple Icons</p>
            <p className="text-sm text-slate-500">Use simplified icons without gradients or fine details</p>
          </div>
          <ToggleSwitch checked={settings.simpleIcons} onChange={() => toggle('simpleIcons')} />
        </div>
      </Section>

      <Section title="Notifications" icon={FaBell}>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-slate-800 dark:text-slate-100">Push Notifications</p>
            <p className="text-sm text-slate-500">Receive alerts when activities are completed</p>
          </div>
          <ToggleSwitch checked={settings.notifications} onChange={() => toggle('notifications')} />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-slate-800 dark:text-slate-100">Email Updates</p>
            <p className="text-sm text-slate-500">Weekly progress summaries sent to your email</p>
          </div>
          <ToggleSwitch checked={settings.emailUpdates} onChange={() => toggle('emailUpdates')} />
        </div>
      </Section>

      <Section title="Language & Region" icon={FaGlobe}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-slate-800 dark:text-slate-100">Display Language</p>
            <p className="text-sm text-slate-500">Select your preferred language</p>
          </div>
          <select className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20 w-full md:w-auto">
            <option>English (US)</option>
            <option>Spanish</option>
            <option>French</option>
          </select>
        </div>
      </Section>

      <div className="flex justify-end gap-3 pt-4">
        <Button variant="ghost">Cancel</Button>
        <Button>Save Changes</Button>
      </div>
    </div>
  );
}
