import { createContext, useContext, useEffect, useState } from "react";
import { io } from "socket.io-client";
import { useSnackbar } from "notistack";

const NotificationContext = createContext();

export const Notifaction = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error(
      "useNotifications must be used within NotificationProvider"
    );
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [unreadCount, setUnreadCount] = useState(0);
  const [notifications, setNotifications] = useState([]);
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    // Get token and user info
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");

    if (!token || !user) return;

    let userData, userId;
    try {
      userData = JSON.parse(user);
      // Structure: userData.user.id (based on Context.jsx)
      userId = user?.user.id;

      console.log(userData);

      if (!userId) {
        console.error("User ID not found in localStorage");
        return;
      }
    } catch (error) {
      console.error("Error parsing user from localStorage:", error);
      return;
    }

    // Connect to Socket.IO
    const newSocket = io("http://82.112.227.155:5008/api/", {
      auth: { token },
      transports: ["websocket", "polling"],
    });

    newSocket.on("connect", () => {
      console.log("✅ Connected to Socket.IO server");

      // Authenticate the user after connection
      if (userId) {
        newSocket.emit("authenticate", {
          userId: userId.toString(),
          departmentIds: userData?.user?.departmentIds || [], // إذا كان لديك معلومات الأقسام
        });
      }
    });

    newSocket.on("disconnect", () => {
      console.log("❌ Disconnected from Socket.IO server");
    });

    // Receive unread count
    newSocket.on("unread_count", (data) => {
      console.log("📊 Unread count:", data.count);
      setUnreadCount(data.count);
    });

    // Receive new notifications
    newSocket.on("notification", (notification) => {
      console.log("🔔 New notification:", notification);

      // Add notification to the list
      setNotifications((prev) => [notification, ...prev]);
      setUnreadCount((prev) => prev + 1);

      // Show snackbar notification
      enqueueSnackbar(notification.message, {
        variant: "info",
        autoHideDuration: 5000,
        anchorOrigin: { vertical: "top", horizontal: "left" },
      });
    });

    // Handle notification read confirmation
    newSocket.on("notification_read", (data) => {
      console.log("✓ Notification marked as read:", data.notificationId);
    });

    // Handle all notifications read confirmation
    newSocket.on("all_notifications_read", () => {
      console.log("✓ All notifications marked as read");
    });

    newSocket.on("connect_error", (error) => {
      console.error("❌ Socket connection error:", error);
    });

    newSocket.on("error", (error) => {
      console.error("❌ Socket error:", error);
      enqueueSnackbar(error.message || "Connection error", {
        variant: "error",
      });
    });

    setSocket(newSocket);

    return () => {
      newSocket.close();
    };
  }, [enqueueSnackbar]);

  const markAsRead = (notificationId) => {
    if (socket) {
      socket.emit("mark_as_read", { notificationId });

      setNotifications((prev) =>
        prev.map((n) => (n.id === notificationId ? { ...n, isRead: true } : n))
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
    }
  };

  const markAllAsRead = () => {
    if (socket) {
      const userStr = localStorage.getItem("user");
      if (userStr) {
        try {
          const userData = JSON.parse(userStr);
          const userId = userData?.user?.id;

          if (userId) {
            socket.emit("mark_all_as_read", { userId: userId.toString() });
            setNotifications((prev) =>
              prev.map((n) => ({ ...n, isRead: true }))
            );
            setUnreadCount(0);
          }
        } catch (error) {
          console.error("Error parsing user data:", error);
        }
      }
    }
  };

  const value = {
    socket,
    notifications,
    unreadCount,
    setUnreadCount,
    markAsRead,
    markAllAsRead,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

export default NotificationProvider;
