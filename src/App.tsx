import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, Container } from "@mui/material";
import TicketListPage from "./pages/TicketListPage";
import AddTicketPage from "./pages/AddTicketPage";

const App: React.FC = () => {
  return (
    <Router>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>Ticket Office</Typography>
          <Button color="inherit" component={Link} to="/">Tickets</Button>
          <Button color="inherit" component={Link} to="/new">New Ticket</Button>
        </Toolbar>
      </AppBar>
      <Container sx={{ mt: 4 }}>
        <Routes>
          <Route path="/" element={<TicketListPage />} />
          <Route path="/new" element={<AddTicketPage />} />
        </Routes>
      </Container>
    </Router>
  );
};

export default App;