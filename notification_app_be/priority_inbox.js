const { Log } = require("../logging_middleware/index");

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJlMjNjc2V1MDg2MkBiZW5uZXR0LmVkdS5pbiIsImV4cCI6MTc3ODQ4MjMzNiwiaWF0IjoxNzc4NDgxNDM2LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNzA1MThkYmMtMWQ0Yi00OWQwLTk4MjQtNjJjMzdlYzRmNTUzIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoicm9oaXQgbiIsInN1YiI6IjRhMmYxNjhjLWE5MzMtNDg4My04NzNiLTc2MmQ2MWVkMjA4OCJ9LCJlbWFpbCI6ImUyM2NzZXUwODYyQGJlbm5ldHQuZWR1LmluIiwibmFtZSI6InJvaGl0IG4iLCJyb2xsTm8iOiJlMjNjc2V1MDg2MiIsImFjY2Vzc0NvZGUiOiJUZkR4Z3IiLCJjbGllbnRJRCI6IjRhMmYxNjhjLWE5MzMtNDg4My04NzNiLTc2MmQ2MWVkMjA4OCIsImNsaWVudFNlY3JldCI6IkNkTnlNWGVKd2pwS0hjTXEifQ.YZTEMg6LKqVLePbLeVOadqdWbUdoB7YYveniLRxCnIA";

const TYPE_WEIGHT = {
  Placement: 3,
  Result: 2,
  Event: 1
};

async function fetchNotifications() {
  await Log("backend", "info", "service", "Fetching notifications from API");

  const response = await fetch("http://4.224.186.213/evaluation-service/notifications", {
    headers: {
      "Authorization": `Bearer ${TOKEN}`
    }
  });

  const data = await response.json();
  
  if (!data.notifications) {
    console.log("API Error:", data);
    await Log("backend", "error", "service", `API error: ${JSON.stringify(data)}`);
    throw new Error("Failed to fetch notifications");
  }

  await Log("backend", "info", "service", `Fetched ${data.notifications.length} notifications successfully`);
  return data.notifications;
}

function calculatePriorityScore(notification) {
  const typeScore = TYPE_WEIGHT[notification.Type] || 0;
  const timestamp = new Date(notification.Timestamp).getTime();
  return typeScore * 1e13 + timestamp;
}

async function getTopNotifications(n = 10) {
  await Log("backend", "info", "service", `Calculating top ${n} priority notifications`);

  const notifications = await fetchNotifications();

  const sorted = notifications
    .map(notif => ({ ...notif, priorityScore: calculatePriorityScore(notif) }))
    .sort((a, b) => b.priorityScore - a.priorityScore)
    .slice(0, n);

  await Log("backend", "info", "service", `Top ${n} notifications calculated successfully`);
  return sorted;
}

getTopNotifications(10).then(top => {
  console.log("\n===== TOP 10 PRIORITY NOTIFICATIONS =====\n");
  top.forEach((notif, i) => {
    console.log(`${i + 1}. [${notif.Type}] ${notif.Message} — ${notif.Timestamp}`);
  });
}).catch(err => {
  console.error("Error:", err.message);
});