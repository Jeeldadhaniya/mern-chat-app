import React from 'react';

const UserListItem = ({ user, handleFunction }) => {
  return (
    <div
      onClick={handleFunction}
      className="cursor-pointer bg-slate-800 hover:bg-slate-700 w-full flex items-center text-slate-200 px-3 py-2 mb-2 rounded-lg transition-colors border border-slate-700/50"
    >
      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-inner flex-shrink-0 mr-3">
        {user.username.charAt(0).toUpperCase()}
      </div>
      <div className="flex flex-col truncate">
        <span className="font-semibold text-sm truncate">{user.username}</span>
        <span className="text-xs text-slate-400 truncate cursor-not-allowed">
          <b>Email: </b>
          {user.email}
        </span>
      </div>
    </div>
  );
};

export default UserListItem;
