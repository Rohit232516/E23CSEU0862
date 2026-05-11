import React, { useState } from "react";
import {
  Container, Typography, Box, ToggleButton,
  ToggleButtonGroup, CircularProgress, Pagination, Alert
} from "@mui/material";
import NotificationCard from "../components/NotificationCard";
import { useNotifications } from "../hooks/useNotifications";
import { Log } from "../logging_middleware";

export default function AllNotifications() {
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState("");
  const [readIds, setReadIds] = useState(new Set());

  const { notifications, loading, error } = useNotifications({
    page,
    limit: 10,
    notification_type: filter
  });

  const handleFilterChange = async (e, newFilter) => {
    await Log("frontend", "info", "page", `Filter changed to: ${newFilter}`);
    setFilter(newFilter || "");
    setPage(1);
  };

  const handleCardClick = (id) => {
    setReadIds(prev => new Set([...prev, id]));
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        All Notifications
      </Typography>

      <Box mb={3}>
        <ToggleButtonGroup
          value={filter}
          exclusive
          onChange={handleFilterChange}
          size="small"
        >
          <ToggleButton value="">All</ToggleButton>
          <ToggleButton value="Placement">Placement</ToggleButton>
          <ToggleButton value="Result">Result</ToggleButton>
          <ToggleButton value="Event">Event</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {loading && (
        <Box display="flex" justifyContent="center" mt={4}>
          <CircularProgress />
        </Box>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error} — Token may have expired. Please refresh.
        </Alert>
      )}

      {!loading && !error && notifications.map(n => (
        <NotificationCard
          key={n.ID}
          notification={n}
          isRead={readIds.has(n.ID)}
          onClick={handleCardClick}
        />
      ))}

      {!loading && !error && (
        <Box display="flex" justifyContent="center" mt={3}>
          <Pagination
            count={10}
            page={page}
            onChange={(e, val) => setPage(val)}
            color="primary"
          />
        </Box>
      )}
    </Container>
  );
}