import React, { useState, useEffect, useRef } from 'react';

const ChatWindow = ({ socket, conversationId, currentUserId }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (conversationId) {
      fetch(`/api/chat/messages/${conversationId}`)
        .then(res => res.json())
        .then(data => setMessages(data))
        .catch(err => console.error(err));

      socket.emit('join_conversation', conversationId);
    }
  }, [conversationId]);

  useEffect(() => {
    socket.on('receive_message', (data) => {
      if (data.conversationId === conversationId) {
        setMessages((prev) => [...prev, data]);
      }
    });

    return () => socket.off('receive_message');
  }, [socket, conversationId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const messageData = {
      conversationId,
      sender: currentUserId,
      content: newMessage,
      timestamp: new Date()
    };

    try {
      await socket.emit('send_message', messageData);
      setMessages((prev) => [...prev, messageData]);
      setNewMessage('');

      await fetch('/api/chat/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(messageData)
      });

    } catch (err) {
      console.error('Error sending message:', err);
    }
  };

  return (
    <div className="chat-window">
      <div className="messages-container">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${msg.sender === currentUserId ? 'sent' : 'received'}`}
          >
            <p>{msg.content}</p>
            <span>{new Date(msg.timestamp).toLocaleTimeString()}</span>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <form onSubmit={sendMessage} className="message-input-form">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type a message..."
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
};

export default ChatWindow;
