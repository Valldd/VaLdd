// src/components/Notification.jsx
import React from 'react';

const Notification = ({ notification }) => {
  if (!notification) return null;

  return (
    <div
      className={`fixed top-20 right-4 z-50 px-6 py-4 rounded-lg shadow-lg animate-slide-in ${
        notification.type === 'success' ? 'bg-green-600' : 'bg-blue-600'
      } text-white font-bold`}
    >
      {notification.message}
    </div>
  );
};

export default Notification;