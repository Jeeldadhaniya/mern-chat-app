import React from 'react';

const UserBadgeItem = ({ user, handleFunction, admin }) => {
  return (
    <div
      onClick={handleFunction}
      className="px-2 py-1 rounded-lg m-1 mb-2 text-xs font-semibold cursor-pointer bg-purple-600/30 text-purple-300 border border-purple-500/50 hover:bg-red-500/30 hover:text-red-300 hover:border-red-500/50 transition-colors flex items-center gap-1"
    >
      {user.username}
      {admin === user._id && <span> (Admin)</span>}
      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
    </div>
  );
};

export default UserBadgeItem;
