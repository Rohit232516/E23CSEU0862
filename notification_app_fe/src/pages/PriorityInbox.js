import React, { useState } from "react";
import {
  Container, Typography, Box, CircularProgress,
  Alert, Slider, Divider
} from "@mui/material";
import NotificationCard from "../components/NotificationCard";
import { useNotifications } from "../hooks/useNotifications";
import { Log } from "../logging_middleware";

const TYPE_WEIGHT = { Placement: 3, Result: 2, Event: 1 };

function getPriorityScore(n) {
  const typeScore = TYPE_WEIGHT[n.Type] || 0;
  const timestamp = new Date(n.Timestamp).getTime();
  return typeScore * 1e13 + timestamp;
}

export default function PriorityInbox() {
  const [topN, setTopN] = useState(10);
  const [readIds, setReadIds] = useState(new Set());

  const { notifications, loading, error } = useNotifications({
    page: 1,
    limit: 50,
    notification_type: ""
  });

  const prioritized = [...notifications]
    .map(n => ({ ...n, score: getPriorityScore(n) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, topN);

  const handleCardClick = async (id) => {
    await Log("frontend", "info", "page", `Priority notification read: ${id}`);
    setReadIds(prev => new Set([...prev, id]));
  };

  const handleSliderChange = async (e, val) => {
    await Log("frontend", "info", "page", `Top N changed to: ${val}`);
    setTopN(val);
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Priority Inbox
      </Typography>

      <Box mb={3}>
        <Typography gutterBottom>
          Showing top <strong>{topN}</strong> notifications
        </Typography>
        <Slider
          value={topN}
          min={5}
          max={20}
          step={5}
          marks={[
            { value: 5, label: "5" },
            { value: 10, label: "10" },
            { value: 15, label: "15" },
            { value: 20, label: "20" }
          ]}
          onChange={handleSliderChange}
          sx={{ maxWidth: 300 }}
        />
      </Box>

      <Divider sx={{ mb: 3 }} />

      {loading && (
        <Box display="flex" justifyContent="center" mt={4}>
          <CircularProgress />
        </Box>
      )}

      {error && (
        <Alert severity="error">{error}</Alert>
      )}

      {!loading && !error && prioritized.map((n, i) => (
        <Box key={n.ID}>
          <Typography variant="caption" color="text.secondary">
            #{i + 1} Priority
          </Typography>
          <NotificationCard
            notification={n}
            isRead={readIds.has(n.ID)}
            onClick={handleCardClick}
          />
        </Box>
      ))}
    </Container>
  );
}
