import { useState, useEffect } from "react";
import { fetchNotifications } from "../api/notifications";
import { Log } from "../logging_middleware";

export function useNotifications({ page, limit, notification_type }) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    Log("frontend", "info", "hook", `useNotifications triggered page=${page} type=${notification_type}`);
    fetchNotifications({ page, limit, notification_type })
      .then(data => {
        setNotifications(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
        Log("frontend", "error", "hook", `Error fetching notifications: ${err.message}`);
      });
  }, [page, limit, notification_type]);

  return { notifications, loading, error };
}