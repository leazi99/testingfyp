import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import ChatList from '../../components/Chat/ChatList';
import ChatWindow from '../../components/Chat/ChatWindow';
import './Messages.css';

const socket = io('/', {
  transports: ['websocket'],
  path: '/socket.io'
});

const Messages = () => {
  const [conversations, setConversations] = useState([]);
  const [selectedConversationId, setSelectedConversationId] = useState(null);
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  useEffect(() => {
    if (userInfo && userInfo._id) {
      fetch(`/api/chat/conversations/${userInfo._id}`)
        .then(res => res.json())
        .then(data => setConversations(data))
        .catch(err => console.error(err));
    }
  }, []);

  return (
    <div className="messages-page">
      <div className="messages-sidebar">
        <ChatList
          conversations={conversations}
          onSelectConversation={setSelectedConversationId}
          selectedConversationId={selectedConversationId}
          currentUserId={userInfo?._id}
        />
      </div>
      <div className="messages-content">
        {selectedConversationId ? (
          <ChatWindow
            socket={socket}
            conversationId={selectedConversationId}
            currentUserId={userInfo?._id}
          />
        ) : (
          <div className="no-chat-selected">
            <p>Select a conversation to start chatting</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Messages;
