import React, { useContext } from 'react';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import { AuthContext } from '../context/AuthContext';

const ChatWindow = ({ selectedChat, messages, currentUser, typingUsers, onSendMessage, onTyping, onDeleteMessage, onDeleteChat }) => {
  const { setSelectedChat } = useContext(AuthContext);
  const [showClearConfirm, setShowClearConfirm] = React.useState(false);

  const getChatName = (loggedUser, users) => {
    if (!users) return '';
    return users[0]._id === loggedUser._id ? users[1].username : users[0].username;
  };

  return (
    <div className={`flex-1 flex flex-col bg-slate-950 h-full relative transition-transform ${!selectedChat ? 'hidden md:flex' : 'flex'}`}>
      {/* Abstract Background Elements */}
      <div className="absolute top-0 left-0 right-0 h-96 bg-gradient-to-b from-blue-900/10 to-transparent pointer-events-none z-0"></div>

      {selectedChat ? (
        <>
          {/* Room Header */}
          <div className="h-16 px-6 flex items-center border-b border-slate-800/60 bg-slate-900/40 backdrop-blur-md sticky top-0 z-10 w-full">
            <div className="flex items-center gap-3 w-full">
              <button 
                onClick={() => setSelectedChat(null)}
                className="md:hidden p-2 mr-1 bg-slate-800 hover:bg-slate-700 rounded-xl text-slate-300 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
              </button>

              <div className="p-2 bg-blue-500/20 rounded-xl text-blue-400 hidden md:block">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="9" x2="20" y2="9"></line><line x1="4" y1="15" x2="20" y2="15"></line><line x1="10" y1="3" x2="8" y2="21"></line><line x1="16" y1="3" x2="14" y2="21"></line></svg>
              </div>
              <div className="truncate max-w-[200px] md:max-w-md">
                <h2 className="font-bold text-slate-100 truncate">
                  {!selectedChat.isGroupChat 
                    ? getChatName(currentUser, selectedChat.users) 
                    : selectedChat.chatName.toUpperCase()}
                </h2>
                <p className="text-xs text-slate-400">
                  {selectedChat.isGroupChat ? `${selectedChat.users.length} members` : 'Direct message'}
                </p>
              </div>
              
              {/* Delete Chat Action */}
              <div className="ml-auto relative">
                <button
                  onClick={() => setShowClearConfirm(true)}
                  className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl transition"
                  title="Delete Chat"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                </button>
                {showClearConfirm && (
                  <div className="absolute right-0 top-12 w-64 p-4 rounded-xl bg-slate-800 border border-slate-700 shadow-2xl z-50 animate-fade-in">
                    <p className="text-sm font-semibold mb-3">Are you sure you want to delete this chat?</p>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => setShowClearConfirm(false)}
                        className="flex-1 py-1.5 text-xs bg-slate-700 hover:bg-slate-600 rounded-lg transition"
                      >
                        Cancel
                      </button>
                      <button 
                        onClick={() => {
                          onDeleteChat(selectedChat._id);
                          setShowClearConfirm(false);
                        }}
                        className="flex-1 py-1.5 text-xs bg-red-600 hover:bg-red-500 text-white rounded-lg transition"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Messages */}
          <MessageList messages={messages} currentUser={currentUser} onDeleteMessage={onDeleteMessage} />

          {/* Typing Indicator */}
          <div className="h-8 px-6 flex items-center text-sm text-slate-400 italic z-10">
            {typingUsers && typingUsers.length > 0 && (
              <div className="flex items-center gap-2">
                <span className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                </span>
                <span>
                 {typingUsers.map(u => u.username).join(', ')} {typingUsers.length > 1 ? 'are' : 'is'} typing...
                </span>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="z-10">
            <MessageInput onSendMessage={onSendMessage} onTyping={onTyping} />
          </div>
        </>
      ) : (
        <div className="flex items-center justify-center h-full w-full flex-col text-slate-500 z-10">
          <div className="w-24 h-24 bg-slate-900 rounded-full shadow-lg shadow-black/20 border border-slate-800 flex items-center justify-center text-slate-600 mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
          </div>
          <h2 className="text-2xl font-bold text-slate-400 mb-2">Click on a user to start chatting</h2>
          <p className="text-sm">Search for someone or create a group to begin</p>
        </div>
      )}
    </div>
  );
};

export default ChatWindow;
