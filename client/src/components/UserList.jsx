import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import UserListItem from './UserListItem';
import GroupChatModal from './GroupChatModal';

const UserList = ({ fetchAgain }) => {
  const [search, setSearch] = useState('');
  const [searchResult, setSearchResult] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const { user, logout, selectedChat, setSelectedChat, chats, setChats, notifications, setNotifications } = useContext(AuthContext);

  const fetchChats = async () => {
    try {
      const { data } = await api.get('/chat');
      setChats(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (user) fetchChats();
    // eslint-disable-next-line
  }, [fetchAgain, user]);

  const handleSearch = async (query) => {
    setSearch(query);
    if (!query) {
      setSearchResult([]);
      return;
    }
    try {
      setLoading(true);
      const { data } = await api.get(`/users?search=${query}`);
      setLoading(false);
      setSearchResult(data);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const accessChat = async (userId) => {
    try {
      setLoading(true);
      const { data } = await api.post('/chat', { userId });

      if (!chats.find((c) => c._id === data._id)) {
        setChats([data, ...chats]);
      }
      
      setSelectedChat(data);
      setLoading(false);
      setSearch('');
      setSearchResult([]);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const getChatName = (loggedUser, users) => {
    return users[0]._id === loggedUser._id ? users[1].username : users[0].username;
  };

  return (
    <div className={`w-full md:w-80 bg-slate-900 border-r border-slate-800 flex flex-col h-full flex-shrink-0 transition-transform ${selectedChat ? 'hidden md:flex' : 'flex'}`}>
      {/* Header & User Profile */}
      <div className="p-4 border-b border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
            MERN Chat
          </h1>
          <div className="flex items-center gap-1">
            {/* Profile icon */}
            <Link
              to="/profile"
              className="text-slate-400 hover:text-blue-400 p-2 rounded-lg hover:bg-slate-800 transition"
              title="My Profile"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </Link>
            {/* Settings icon */}
            <Link
              to="/settings"
              className="text-slate-400 hover:text-blue-400 p-2 rounded-lg hover:bg-slate-800 transition"
              title="Settings"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
              </svg>
            </Link>
            {/* Logout icon */}
            <button onClick={logout} className="text-slate-400 hover:text-red-400 p-2 rounded-lg hover:bg-slate-800 transition" title="Logout">
               <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
            </button>
          </div>
        </div>
        
        <div className="flex bg-slate-800/80 items-center justify-between p-3 rounded-xl border border-slate-700/50">
          <div className="flex items-center gap-3 w-full">
            <div className="w-9 h-9 flex-shrink-0 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
              {user?.username?.charAt(0).toUpperCase()}
            </div>
            <span className="font-semibold text-slate-200 truncate pr-2">{user?.username}</span>
          </div>
        </div>
      </div>

      {/* Global Search */}
      <div className="p-4 pb-0">
        <div className="relative">
          <input
            type="text"
            placeholder="Search users to chat..."
            className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 border border-slate-700 transition"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
          />
          <svg className="absolute left-3 top-3.5 text-slate-500" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
        </div>
      </div>

      {/* Search Results OR Chat List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-1">
        {search ? (
           <div className="mt-2">
             <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 px-1">Search Results</h2>
             {loading ? (
               <div className="text-center text-slate-400 mt-5">Searching...</div>
             ) : (
               searchResult?.map(u => (
                 <UserListItem key={u._id} user={u} handleFunction={() => accessChat(u._id)} />
               ))
             )}
           </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-3 px-1 mt-2">
              <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider">My Chats</h2>
              <GroupChatModal>
                <button className="flex items-center gap-1 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-1 rounded-md transition border border-slate-700">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg> Group
                </button>
              </GroupChatModal>
            </div>
            
            {chats ? (
              chats.map((chat) => {
                const unreadCount = notifications.filter(n => n.chatId._id === chat._id).length;
                return (
                  <button
                    onClick={() => {
                      setSelectedChat(chat);
                      // Clear notifications for this chat when opening it
                      setNotifications(notifications.filter(n => n.chatId._id !== chat._id));
                    }}
                    key={chat._id}
                    className={`w-full flex items-center p-3 rounded-xl transition-all ${
                      selectedChat?._id === chat._id
                        ? "bg-blue-600/20 border border-blue-500/30"
                        : "bg-slate-900 hover:bg-slate-800 border border-transparent"
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-white mr-3 shadow-inner ${chat.isGroupChat ? 'bg-gradient-to-tr from-purple-500 to-pink-600' : 'bg-gradient-to-tr from-blue-500 to-indigo-600'}`}>
                      {chat.isGroupChat ? chat.chatName.charAt(0).toUpperCase() : getChatName(user, chat.users).charAt(0).toUpperCase()}
                    </div>
                    <div className="text-left flex-1 truncate">
                      <div className="flex justify-between items-center">
                        <p className={`font-semibold truncate ${selectedChat?._id === chat._id ? 'text-blue-400' : 'text-slate-200'} ${unreadCount > 0 ? 'font-bold' : ''}`}>
                          {!chat.isGroupChat ? getChatName(user, chat.users) : chat.chatName}
                        </p>
                        {/* Unread Badge */}
                        {unreadCount > 0 && (
                          <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full ml-2">
                            {unreadCount}
                          </span>
                        )}
                      </div>
                      {chat.latestMessage && (
                        <p className={`text-xs truncate mt-0.5 ${unreadCount > 0 ? 'text-slate-300 font-medium' : 'text-slate-500'}`}>
                          <b>{chat.latestMessage.senderId?.username || chat.latestMessage.senderName} : </b>
                          {chat.latestMessage.content.length > 35
                            ? chat.latestMessage.content.substring(0, 36) + "..."
                            : chat.latestMessage.content}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })
            ) : (
              <div className="text-center text-slate-500 text-sm mt-10">No chats found.</div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default UserList;
