import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import toast, { Toaster } from 'react-hot-toast';

/* ─── tiny helpers ─── */
const Spinner = () => (
  <svg className="animate-spin h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
  </svg>
);

const InputField = ({ label, type = 'text', value, onChange, placeholder }) => (
  <div className="flex flex-col gap-1 w-full">
    <label className="text-sm font-medium text-slate-300">{label}</label>
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="bg-slate-900/50 border border-slate-700 text-slate-100 rounded-xl px-4 py-3 text-sm
                 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                 placeholder:text-slate-500 transition-all shadow-sm w-full hover:border-slate-600"
    />
  </div>
);

const Card = ({ children, title, icon }) => (
  <div className="bg-slate-800 border border-slate-700/50 rounded-xl p-6 shadow-md shadow-black/20 hover:shadow-lg hover:border-slate-600/50 transition-all duration-300 w-full flex flex-col group">
    {title && (
      <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2 border-b border-slate-700/50 pb-3 group-hover:border-slate-600/50 transition-colors">
        {icon && <span className="text-blue-400">{icon}</span>}
        {title}
      </h2>
    )}
    {children}
  </div>
);

/* ─── main component ─── */
const Profile = () => {
  const { user, updateUser } = useContext(AuthContext);

  // profile data
  const [profile, setProfile] = useState(null);
  const [fetching, setFetching] = useState(true);

  // edit-profile form
  const [username, setUsername] = useState('');
  const [email, setEmail]       = useState('');
  const [saving, setSaving]     = useState(false);

  // change-password form
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [changing, setChanging]       = useState(false);

  /* fetch profile on mount */
  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get('/users/profile');
        setProfile(data);
        setUsername(data.username);
        setEmail(data.email);
      } catch (err) {
        toast.error(err.response?.data?.message || 'Failed to load profile');
      } finally {
        setFetching(false);
      }
    };
    load();
  }, []);

  /* update profile */
  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    if (!username.trim() || !email.trim()) {
      return toast.error('Username and email cannot be empty');
    }
    setSaving(true);
    try {
      const { data } = await api.put('/users/profile', { username, email });
      setProfile(data);
      updateUser({ username: data.username, email: data.email });
      toast.success('Profile updated successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  /* change password */
  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (!oldPassword || !newPassword) return toast.error('Please fill in both password fields');
    setChanging(true);
    try {
      const { data } = await api.put('/users/change-password', { oldPassword, newPassword });
      toast.success(data.message || 'Password changed!');
      setOldPassword('');
      setNewPassword('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Password change failed');
    } finally {
      setChanging(false);
    }
  };

  /* avatar initials */
  const initials = profile?.username
    ? profile.username.slice(0, 2).toUpperCase()
    : user?.username?.charAt(0).toUpperCase() ?? '?';

  /* member-since date */
  const memberSince = profile?.createdAt
    ? new Date(profile.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    : '—';

  return (
    <div className="max-h-screen overflow-y-auto scroll-smooth bg-slate-900 text-slate-100 flex flex-col relative w-full">
      <Toaster position="top-right" toastOptions={{ style: { background: '#1e293b', color: '#f1f5f9', border: '1px solid #334155' } }} />

      {/* Profile Header (Fixed sticky header) */}
      <header className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/90 backdrop-blur-md shadow-sm">
        <div className="flex items-center gap-4">
          <Link to="/chat" className="text-slate-400 hover:text-white transition-colors p-2 rounded-xl hover:bg-slate-800 flex items-center justify-center" title="Back to chat">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
          </Link>
          <h1 className="text-xl font-bold text-white tracking-tight">Account Settings</h1>
        </div>
      </header>

      {fetching ? (
        <div className="flex-1 flex items-center justify-center min-h-[50vh]">
          <div className="text-blue-500 scale-150"><Spinner /></div>
        </div>
      ) : (
        <main className="flex-1 w-full max-w-4xl mx-auto p-4 md:p-6 flex flex-col gap-4">
          
          {/* Top Section: Avatar Header Profile Card */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-800/80 border border-slate-700/50 rounded-xl p-6 shadow-md flex flex-col sm:flex-row items-center sm:items-start gap-6 relative overflow-hidden group hover:shadow-lg transition-shadow duration-300">
            <div className="absolute top-[-50%] right-[-10%] w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-blue-500/20 transition-all duration-700"></div>
            
            <div className="w-28 h-28 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-4xl font-bold text-white shadow-xl flex-shrink-0 border-4 border-slate-900 transition-transform duration-300 group-hover:scale-105">
              {initials}
            </div>
            <div className="text-center sm:text-left flex-1 pt-2 z-10 w-full">
              <h2 className="text-3xl font-bold text-white mb-1 group-hover:text-blue-100 transition-colors">{profile?.username}</h2>
              <p className="text-slate-400 font-medium mb-3">{profile?.email}</p>
              <div className="inline-flex items-center px-3 py-1 bg-slate-900/50 rounded-full text-xs text-slate-400 font-medium border border-slate-700/50">
                Member since {memberSince}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            
            {/* Middle Section: Account Details (Edit Profile) */}
            <Card 
              title="Account Details" 
              icon={<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>}
            >
              <form onSubmit={handleUpdateProfile} className="flex flex-col gap-4 flex-1">
                <InputField label="Username" value={username} onChange={e => setUsername(e.target.value)} placeholder="Your username" />
                <InputField label="Email Address" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" />
                
                <div className="mt-auto pt-4 border-t border-slate-700/40">
                  <button
                    type="submit"
                    disabled={saving}
                    className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 disabled:opacity-70 text-white font-semibold py-3 px-4 rounded-xl shadow-md shadow-blue-500/20 transition-all transform active:scale-[0.98]"
                  >
                    {saving ? <><Spinner /> Saving...</> : 'Save Profile Details'}
                  </button>
                </div>
              </form>
            </Card>

            {/* Bottom Section: Security / Settings */}
            <Card 
              title="Change Password" 
              icon={<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>}
            >
              <form onSubmit={handleChangePassword} className="flex flex-col gap-4 flex-1">
                <InputField label="Current Password" type="password" value={oldPassword} onChange={e => setOldPassword(e.target.value)} placeholder="••••••••" />
                <InputField label="New Password" type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} placeholder="Min. 6 characters" />
                
                <div className="mt-auto pt-4 border-t border-slate-700/40">
                  <button
                    type="submit"
                    disabled={changing}
                    className="w-full flex items-center justify-center gap-2 bg-slate-700 hover:bg-slate-600 active:bg-slate-800 disabled:opacity-70 text-white font-semibold py-3 px-4 rounded-xl shadow-md transition-all transform active:scale-[0.98]"
                  >
                    {changing ? <><Spinner /> Updating...</> : 'Update Security'}
                  </button>
                </div>
              </form>
            </Card>

            {/* Section: Bio / About Mockup */}
            <Card 
              title="Bio & About" 
              icon={<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>}
            >
              <div className="flex flex-col gap-3 text-sm text-slate-300">
                <p>Hello! I'm {profile?.username}. I enjoy spontaneous chats and meeting new people. Reach out if you want to connect!</p>
                <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700/50 italic text-slate-400 group-hover:border-slate-600 transition-colors">
                  "{profile?.username}'s personal bio section. You can customize this further!"
                </div>
              </div>
            </Card>

            {/* Section: Recent Activity Mockup */}
            <Card 
              title="Recent Activity" 
              icon={<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>}
            >
              <div className="flex flex-col gap-5 text-sm">
                <div className="flex items-start gap-4">
                  <div className="w-2.5 h-2.5 rounded-full bg-blue-500 mt-1 flex-shrink-0 animate-pulse"></div>
                  <div>
                    <p className="text-slate-200 font-medium">Logged in from new device</p>
                    <p className="text-xs text-slate-500 mt-0.5">2 hours ago • Chrome on Windows</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-500 mt-1 flex-shrink-0"></div>
                  <div>
                    <p className="text-slate-200 font-medium">Password successfully updated</p>
                    <p className="text-xs text-slate-500 mt-0.5">Yesterday • 14:32</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500 mt-1 flex-shrink-0"></div>
                  <div>
                    <p className="text-slate-200 font-medium">Profile created</p>
                    <p className="text-xs text-slate-500 mt-0.5">{memberSince}</p>
                  </div>
                </div>
              </div>
            </Card>

          </div>
        </main>
      )}
    </div>
  );
};

export default Profile;
