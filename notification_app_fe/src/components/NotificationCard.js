import React from "react";
import { Card, CardContent, Typography, Chip, Box } from "@mui/material";
import { Log } from "../logging_middleware";

const typeColors = {
  Placement: "success",
  Result: "warning",
  Event: "info"
};

export default function NotificationCard({ notification, isRead, onClick }) {
  const handleClick = async () => {
    await Log("frontend", "info", "component", `Notification clicked: ${notification.ID}`);
    onClick(notification.ID);
  };

  return (
    <Card
      onClick={handleClick}
      sx={{
        mb: 2,
        cursor: "pointer",
        backgroundColor: isRead ? "#f5f5f5" : "#ffffff",
        borderLeft: isRead ? "4px solid #ccc" : "4px solid #1976d2",
        boxShadow: isRead ? 1 : 3,
        transition: "all 0.2s ease"
      }}
    >
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography
            variant="subtitle1"
            fontWeight={isRead ? "normal" : "bold"}
            color={isRead ? "text.secondary" : "text.primary"}
          >
            {notification.Message}
          </Typography>
          <Chip
            label={notification.Type}
            color={typeColors[notification.Type] || "default"}
            size="small"
          />
        </Box>
        <Box display="flex" justifyContent="space-between" mt={1}>
          <Typography variant="caption" color="text.secondary">
            {new Date(notification.Timestamp).toLocaleString()}
          </Typography>
          {!isRead && (
            <Typography variant="caption" color="primary" fontWeight="bold">
              NEW
            </Typography>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}