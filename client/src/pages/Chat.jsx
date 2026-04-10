import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import UserList from '../components/UserList';
import ChatWindow from '../components/ChatWindow';
import socket from '../services/socket';
import api from '../services/api';
import toast, { Toaster } from 'react-hot-toast';

const Chat = () => {
  const { user, selectedChat, setChats, chats, notifications, setNotifications } = useContext(AuthContext);
  
  const [messages, setMessages] = useState([]);
  const [typingUsers, setTypingUsers] = useState([]); // Array instead of boolean
  const [socketConnected, setSocketConnected] = useState(false);
  const [fetchAgain, setFetchAgain] = useState(false);
  
  const [typingTimeout, setTypingTimeout] = useState(null);

  // Initial connection
  useEffect(() => {
    socket.emit('setup', user);
    socket.on('connected', () => setSocketConnected(true));
    
    socket.on('typing', (userTyping) => {
      setTypingUsers((prev) => {
        if (!prev.find(u => u._id === userTyping._id)) {
          return [...prev, userTyping];
        }
        return prev;
      });
    });
    
    socket.on('stop_typing', (userStopped) => {
      setTypingUsers((prev) => prev.filter(u => u._id !== userStopped._id));
    });

    return () => {
      socket.off('connected');
      socket.off('typing');
      socket.off('stop_typing');
    };
  }, [user]);

  // Fetch logic
  useEffect(() => {
    const fetchMessages = async () => {
      if (!selectedChat) return;

      try {
        const { data } = await api.get(`/messages/${selectedChat._id}`);
        setMessages(data);
        socket.emit('join_chat', selectedChat._id);
      } catch (error) {
        console.error(error);
      }
    };

    fetchMessages();
  }, [selectedChat]);

  // Message Receiving Event Handler
  useEffect(() => {
    const handleReceiveMessage = (newMessageReceived) => {
      if (
        !selectedChat || 
        selectedChat._id !== newMessageReceived.chatId._id
      ) {
        // Notification logic
        if (!notifications.includes(newMessageReceived)) {
          setNotifications([newMessageReceived, ...notifications]);
          setFetchAgain(!fetchAgain);
        }
      } else {
        setMessages([...messages, newMessageReceived]);
      }
    };

    socket.on('message_received', handleReceiveMessage);

    return () => {
      socket.off('message_received', handleReceiveMessage);
    };
  });

  const handleSendMessage = async (content) => {
    socket.emit('stop_typing', { chatId: selectedChat._id, user });
    try {
      const { data } = await api.post('/messages', {
        content: content,
        chatId: selectedChat._id,
      });

      socket.emit('new_message', data);
      setMessages([...messages, data]);
      setFetchAgain(!fetchAgain);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDeleteMessage = async (messageId) => {
    try {
      await api.delete(`/messages/${messageId}`);
      setMessages((prev) => prev.filter((msg) => msg._id !== messageId));
      toast.success('Message deleted');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete message');
    }
  };

  const handleDeleteChat = async (chatId) => {
    try {
      await api.delete(`/messages/chat/${chatId}`);
      setMessages([]);
      toast.success('Chat deleted successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete chat');
    }
  };

  const handleTypingStart = () => {
    if (!socketConnected || !selectedChat) return;

    socket.emit('typing', { chatId: selectedChat._id, user });
    
    // Clear old timeout
    if (typingTimeout) clearTimeout(typingTimeout);
    
    // Start new timeout
    const timeout = setTimeout(() => {
      socket.emit('stop_typing', { chatId: selectedChat._id, user });
    }, 3000);
    
    setTypingTimeout(timeout);
  };

  return (
    <div className="flex h-screen bg-slate-900 text-slate-100 overflow-hidden">
      <Toaster position="top-right" toastOptions={{ style: { background: '#1e293b', color: '#f1f5f9', border: '1px solid #334155' } }} />
      <UserList fetchAgain={fetchAgain} />
      
      <ChatWindow 
        selectedChat={selectedChat}
        messages={messages}
        currentUser={user}
        typingUsers={typingUsers}
        onSendMessage={handleSendMessage}
        onTyping={handleTypingStart}
        onDeleteMessage={handleDeleteMessage}
        onDeleteChat={handleDeleteChat}
      />
    </div>
  );
};

export default Chat;
