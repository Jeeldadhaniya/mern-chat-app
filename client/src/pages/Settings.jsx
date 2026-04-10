import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import toast, { Toaster } from 'react-hot-toast';

/* ─── Toggle switch component ─── */
const Toggle = ({ checked, onChange, id }) => (
  <label htmlFor={id} className="relative inline-flex items-center cursor-pointer">
    <input id={id} type="checkbox" className="sr-only peer" checked={checked} onChange={onChange} />
    <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500
                    rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white
                    after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white
                    after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5
                    after:transition-all peer-checked:bg-blue-600 transition-colors" />
  </label>
);

/* ─── Setting row ─── */
const SettingRow = ({ icon, title, description, children }) => (
  <div className="flex items-center justify-between p-4 rounded-xl bg-slate-800/50 border border-slate-700/30 hover:border-slate-600/50 transition-all">
    <div className="flex items-center gap-3">
      <span className="text-slate-400">{icon}</span>
      <div>
        <p className="text-sm font-semibold text-slate-200">{title}</p>
        {description && <p className="text-xs text-slate-500 mt-0.5">{description}</p>}
      </div>
    </div>
    {children}
  </div>
);

/* ─── Main component ─── */
const Settings = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  // Dark / light mode — persisted to localStorage
  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem('theme');
    return stored ? stored === 'dark' : true; // default dark
  });

  // Notification sounds – UI only
  const [notifications, setNotifications] = useState(() => {
    return localStorage.getItem('notifications') !== 'false';
  });

  // Apply theme class to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      root.classList.remove('light');
      root.style.colorScheme = 'dark';
      document.body.style.background = '#0f172a';
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
      root.style.colorScheme = 'light';
      document.body.style.background = '#f1f5f9';
    }
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const handleNotificationToggle = () => {
    const next = !notifications;
    setNotifications(next);
    localStorage.setItem('notifications', String(next));
    toast.success(next ? 'Notifications enabled' : 'Notifications muted', {
      icon: next ? '🔔' : '🔕',
    });
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const themeClasses = darkMode
    ? 'min-h-screen bg-slate-900 text-slate-100'
    : 'min-h-screen bg-slate-100 text-slate-900';

  const cardClasses = darkMode
    ? 'bg-slate-800/60 border border-slate-700/40'
    : 'bg-white border border-slate-200';

  const headerClasses = darkMode
    ? 'border-slate-800 bg-slate-900/80'
    : 'border-slate-200 bg-white/80';

  return (
    <div className={`${themeClasses} flex flex-col transition-colors duration-300`}>
      <Toaster position="top-right" toastOptions={{ style: { background: darkMode ? '#1e293b' : '#fff', color: darkMode ? '#f1f5f9' : '#0f172a', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}` } }} />

      {/* Top bar */}
      <header className={`flex items-center gap-4 px-6 py-4 border-b ${headerClasses} backdrop-blur sticky top-0 z-10`}>
        <Link to="/chat" className={`${darkMode ? 'text-slate-400 hover:text-blue-400 hover:bg-slate-800' : 'text-slate-500 hover:text-blue-500 hover:bg-slate-100'} transition p-2 rounded-lg`} title="Back to chat">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </Link>
        <h1 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
          Settings
        </h1>
      </header>

      <main className="flex-1 overflow-y-auto p-6 max-w-xl mx-auto w-full flex flex-col gap-6">

        {/* Account info */}
        <div className={`${cardClasses} rounded-2xl p-5 shadow-lg`}>
          <p className={`text-xs font-bold uppercase tracking-widest mb-3 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Account</p>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-lg font-bold text-white shadow-lg flex-shrink-0">
              {user?.username?.slice(0, 2).toUpperCase() ?? '?'}
            </div>
            <div>
              <p className={`text-base font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>{user?.username}</p>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{user?.email}</p>
            </div>
            <Link to="/profile" className="ml-auto text-xs bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg font-semibold transition">
              Edit
            </Link>
          </div>
        </div>

        {/* Appearance */}
        <div className={`${cardClasses} rounded-2xl p-5 shadow-lg flex flex-col gap-3`}>
          <p className={`text-xs font-bold uppercase tracking-widest mb-1 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Appearance</p>

          <SettingRow
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                {darkMode
                  ? <><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></>
                  : <><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></>
                }
              </svg>
            }
            title={darkMode ? 'Dark Mode' : 'Light Mode'}
            description="Toggle the app's color theme"
          >
            <Toggle id="theme-toggle" checked={darkMode} onChange={() => setDarkMode(d => !d)} />
          </SettingRow>
        </div>

        {/* Notifications */}
        <div className={`${cardClasses} rounded-2xl p-5 shadow-lg flex flex-col gap-3`}>
          <p className={`text-xs font-bold uppercase tracking-widest mb-1 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Notifications</p>

          <SettingRow
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            }
            title="Message Notifications"
            description="Play a sound when you receive a new message"
          >
            <Toggle id="notif-toggle" checked={notifications} onChange={handleNotificationToggle} />
          </SettingRow>
        </div>

        {/* Danger zone */}
        <div className={`${cardClasses} rounded-2xl p-5 shadow-lg`}>
          <p className="text-xs font-bold uppercase tracking-widest mb-3 text-red-400">Session</p>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 bg-red-600/10 hover:bg-red-600/20 border border-red-500/30 hover:border-red-500/60 text-red-400 hover:text-red-300 font-semibold py-3 rounded-xl transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Logout
          </button>
        </div>

      </main>
    </div>
  );
};

export default Settings;
