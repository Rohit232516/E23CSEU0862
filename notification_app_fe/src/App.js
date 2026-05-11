import React, { useState } from "react";
import { AppBar, Toolbar, Typography, Button, Box, CssBaseline } from "@mui/material";
import AllNotifications from "./pages/AllNotifications";
import PriorityInbox from "./pages/PriorityInbox";
import { Log } from "./logging_middleware";

export default function App() {
  const [page, setPage] = useState("all");

  const navigate = async (target) => {
    await Log("frontend", "info", "component", `Navigating to ${target}`);
    setPage(target);
  };

  return (
    <>
      <CssBaseline />
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Campus Notifications
          </Typography>
          <Button
            color="inherit"
            onClick={() => navigate("all")}
            sx={{ fontWeight: page === "all" ? "bold" : "normal" }}
          >
            All Notifications
          </Button>
          <Button
            color="inherit"
            onClick={() => navigate("priority")}
            sx={{ fontWeight: page === "priority" ? "bold" : "normal" }}
          >
            Priority Inbox
          </Button>
        </Toolbar>
      </AppBar>

      <Box>
        {page === "all" ? <AllNotifications /> : <PriorityInbox />}
      </Box>
    </>
  );
}