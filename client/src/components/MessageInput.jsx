import React, { useState } from 'react';

const MessageInput = ({ onSendMessage, onTyping }) => {
  const [content, setContent] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (content.trim()) {
      onSendMessage(content);
      setContent('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    } else {
      onTyping();
    }
  };

  return (
    <div className="p-4 px-6 pb-6 bg-slate-950">
      <form 
        onSubmit={handleSubmit}
        className="flex items-end gap-3 bg-slate-800 focus-within:bg-slate-800/80 focus-within:ring-2 focus-within:ring-blue-500/50 border border-slate-700/50 rounded-2xl p-2 transition-all shadow-lg"
      >
        <div className="p-2 text-slate-400 hover:text-slate-300 transition-colors cursor-pointer rounded-xl hover:bg-slate-700">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path></svg>
        </div>
        
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your message..."
          className="flex-1 max-h-32 min-h-[44px] bg-transparent border-none resize-none focus:outline-none text-slate-100 placeholder-slate-500 py-3 leading-relaxed"
          rows="1"
        />
        
        <button 
          type="submit"
          disabled={!content.trim()}
          className="p-3 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-500 text-white rounded-xl transition-all transform active:scale-95 flex items-center justify-center shadow-lg shadow-blue-600/20"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
        </button>
      </form>
    </div>
  );
};

export default MessageInput;
