// In your React component (e.g., NotificationComponent.js)
import { useEffect, useState } from 'react';
import io from 'socket.io-client';

const NotificationComponent = () => {
  const [notifications, setNotifications] = useState([]);

  // Create socket connection
  useEffect(() => {
    const socket = io('http://localhost:5019'); // Point to your backend's server URL

    // Listen for incoming notifications
    socket.on('receiveNotification', (message) => {
      console.log('New Notification:', message);
      setNotifications((prevNotifications) => [
        ...prevNotifications,
        message,
      ]);
    });

    // Cleanup on component unmount
    return () => {
      socket.disconnect();
    };
  }, []);

  return (
    <div>
      <h2>Notifications</h2>
      <ul>
        {notifications.map((notification, index) => (
          <li key={index}>{notification}</li>
        ))}
      </ul>
    </div>
  );
};

export default NotificationComponent;
