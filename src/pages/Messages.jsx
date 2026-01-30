// src/pages/Messages.jsx
import React, { useState } from "react";
import "./Messages.css";

const Messages = () => {
  const usersList = [
    "Imran Jaffer",
    "Syeda Zoya",
    "Mirha",
    "Aiaman",
    "Sidra",
    "Abdullah",
    "John",
    "Alice",
    "Michael",
    "Emma",
  ];

  const initialMessages = {
    "Imran Jaffer": ["Hello admin!", "Can I get access?"],
    "Syeda Zoya": ["Please review my report.", "Thanks!"],
    Mirha: ["Need help with dashboard."],
    Aiaman: ["Approved my request?"],
    Sidra: ["Sent my assignment."],
    Abdullah: ["Check messages."],
    John: ["Hello there!"],
    Alice: ["Hi admin!"],
    Michael: ["Request pending."],
    Emma: ["Good morning!"],
  };

  const [messages, setMessages] = useState(initialMessages);
  const [selectedUser, setSelectedUser] = useState(usersList[0]);
  const [newMessage, setNewMessage] = useState("");
  const [mobileView, setMobileView] = useState(false);

  const handleApprove = (index) => {
    const updated = [...messages[selectedUser]];
    updated[index] = updated[index] + " Approved";
    setMessages((prev) => ({ ...prev, [selectedUser]: updated }));
  };

  const handleRemove = (index) => {
    const updated = [...messages[selectedUser]];
    updated.splice(index, 1);
    setMessages((prev) => ({ ...prev, [selectedUser]: updated }));
  };

  const handleSend = () => {
    if (newMessage.trim() === "") return;
    setMessages((prev) => ({
      ...prev,
      [selectedUser]: [...prev[selectedUser], newMessage],
    }));
    setNewMessage("");
  };

  const handleSelectUser = (user) => {
    setSelectedUser(user);
    if (window.innerWidth <= 768) setMobileView(true);
  };

  const handleBack = () => setMobileView(false);

  return (
    <div className="messages-page">
      {/* Users List */}
      <div className={`users-list ${mobileView ? "hide-on-mobile" : ""}`}>
        {usersList.map((user) => (
          <div
            key={user}
            className={`user-item ${selectedUser === user ? "active" : ""}`}
            onClick={() => handleSelectUser(user)}
          >
            <div className="avatar">{user[0]}</div>
            <div className="user-info">
              <span className="name">{user}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Chat Window */}
      <div className={`chat-window ${mobileView ? "mobile-open" : ""}`}>
        <div className="chat-header">
          {mobileView && (
            <button className="back-btn" onClick={handleBack}>
              &larr;
            </button>
          )}
          {selectedUser}
        </div>

        <div className="chat-messages">
          {messages[selectedUser] && messages[selectedUser].length > 0 ? (
            messages[selectedUser].map((msg, idx) => (
              <div key={idx} className="chat-message admin-message">
                <span>{msg}</span>
                <div className="admin-actions">
                  {!msg.includes("✅ Approved") && (
                    <button onClick={() => handleApprove(idx)}>Approve</button>
                  )}
                  <button onClick={() => handleRemove(idx)}>Remove</button>
                </div>
              </div>
            ))
          ) : (
            <p className="no-messages">No messages</p>
          )}
        </div>

        {/* Message Input (Admin reply) */}
        <div className="chat-input">
          <input
            type="text"
            placeholder="Type a reply..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button onClick={handleSend}>Send</button>
        </div>
      </div>
    </div>
  );
};

export default Messages;
