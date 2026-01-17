import React from 'react';

const ChatList = ({ conversations, onSelectConversation, selectedConversationId, currentUserId }) => {
  return (
    <div className="chat-list">
      <h3>Messages</h3>
      <ul>
        {conversations.map((conv) => {
          const otherParticipant = conv.participants.find(p => p._id !== currentUserId);
          return (
            <li
              key={conv._id}
              onClick={() => onSelectConversation(conv._id)}
              className={selectedConversationId === conv._id ? 'active' : ''}
            >
              <div className="conversation-item">
                <span className="participant-name">{otherParticipant?.name || 'Unknown'}</span>
                <span className="last-message">{conv.lastMessage || 'Start conversation'}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ChatList;
