import React, { useEffect, useRef, useState } from 'react';

const MessageList = ({ messages, currentUser, onDeleteMessage }) => {
  const scrollRef = useRef();
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  useEffect(() => {
    // Auto-scroll to bottom
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div 
      className="flex-1 overflow-y-auto px-6 py-4 space-y-6"
      ref={scrollRef}
    >
      {messages.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-full text-slate-500 gap-4">
          <div className="w-20 h-20 rounded-full bg-slate-800/50 flex items-center justify-center">
             <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
          </div>
          <p>No messages yet. Start the conversation!</p>
        </div>
      ) : (
        messages.map((msg, index) => {
          // Compare objects using their ID correctly, fallback to strings
          const senderIdStr = typeof msg.senderId === 'object' ? msg.senderId?._id : msg.senderId;
          const isOwn = senderIdStr === currentUser._id;
          
          return (
            <div 
              key={msg._id || index} 
              className={`flex flex-col ${isOwn ? 'items-end' : 'items-start'} max-w-full`}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-medium text-slate-300">
                  {isOwn ? 'You' : msg.senderName}
                </span>
                <span className="text-xs text-slate-500">
                  {formatDate(msg.createdAt)}
                </span>
              </div>
              
              <div 
                className={`max-w-[70%] px-5 py-3 rounded-2xl relative group ${
                  isOwn 
                    ? 'bg-blue-600 text-white rounded-tr-sm shadow-md shadow-blue-500/10' 
                    : 'bg-slate-800 text-slate-100 rounded-tl-sm shadow-md shadow-slate-900/20 border border-slate-700/50'
                }`}
              >
                {/* Delete button (visible on hover) */}
                {isOwn && (
                  <button
                    onClick={() => setDeleteConfirmId(msg._id || index)}
                    className="opacity-0 group-hover:opacity-100 absolute -left-8 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-red-400 bg-slate-800 rounded-full border border-slate-700 shadow-lg transition-all"
                    title="Delete Message"
                  >
                   <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                  </button>
                )}

                {/* Delete Confirmation Popup */}
                {deleteConfirmId === (msg._id || index) && (
                  <div className="absolute right-full mr-4 top-0 w-48 p-3 rounded-xl bg-slate-800 border border-slate-700 shadow-2xl z-50 text-slate-100">
                    <p className="text-xs font-semibold mb-2">Delete message?</p>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => setDeleteConfirmId(null)}
                        className="flex-1 py-1 text-xs bg-slate-700 hover:bg-slate-600 rounded-md transition"
                      >
                        Cancel
                      </button>
                      <button 
                        onClick={() => {
                          onDeleteMessage(msg._id);
                          setDeleteConfirmId(null);
                        }}
                        className="flex-1 py-1 text-xs bg-red-600 hover:bg-red-500 text-white rounded-md transition"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )}

                <p className="whitespace-pre-wrap leading-relaxed relative z-10">
                  {msg.content}
                </p>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default MessageList;
