import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './MessageWidget.css';

const MessageWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [conversations, setConversations] = useState([]);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  useEffect(() => {
    // Close dropdown when clicking outside
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen && userInfo?._id) {
      fetch(`/api/chat/conversations/${userInfo._id}`)
        .then(res => res.json())
        .then(data => setConversations(data))
        .catch(console.error);
    }
  }, [isOpen, userInfo?._id]);

  const handleSelectConversation = (id) => {
    // Navigate strictly based on role
    const basePath = userInfo.role === 'client' ? '/client/messages' : '/freelancer/messages';
    // Ideally pass the selected conversation ID via state or URL params (not implemented in Messages.jsx yet)
    // For now, just go to messages page
    navigate(basePath);
    setIsOpen(false);
  };

  return (
    <div className="message-widget" ref={dropdownRef}>
      <button className="widget-toggle" onClick={() => setIsOpen(!isOpen)}>
        <MessageSquare size={20} />
        {/* Placeholder for unread count badge */}
        {/* <span className="notification-badge">2</span> */}
      </button>

      {isOpen && (
        <div className="widget-dropdown">
          <div className="widget-header">
            <h3>Messages</h3>
            <div className="widget-actions">
              <button><Search size={16} /></button>
            </div>
          </div>

          <div className="widget-search">
            <Search size={14} className="search-icon" />
            <input type="text" placeholder="Search" />
          </div>

          <div className="widget-tabs">
            <span className="active">Chats</span>
            <span>Requests</span>
          </div>

          <div className="widget-list">
            {conversations.length === 0 ? (
              <p className="no-messages">No active conversations</p>
            ) : (
              conversations.map(conv => {
                const other = conv.participants.find(p => p._id !== userInfo._id);
                return (
                  <div key={conv._id} className="widget-item" onClick={() => handleSelectConversation(conv._id)}>
                    <div className="widget-avatar">
                      {other?.name?.charAt(0) || '?'}
                      <span className="status-dot"></span>
                    </div>
                    <div className="widget-content">
                      <div className="widget-top">
                        <span className="widget-name">{other?.name || 'Unknown'}</span>
                        {other?.email && <span className="widget-handle">@{other.email.split('@')[0]}</span>}
                        <span className="widget-time">Now</span>
                      </div>
                      <p className="widget-last-msg">{conv.lastMessage || 'Start checking...'}</p>
                    </div>
                    {/* <span className="unread-count">2</span> */}
                  </div>
                );
              })
            )}
          </div>

          <div className="widget-footer">
            <button onClick={() => handleSelectConversation(null)}>View All</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MessageWidget;
