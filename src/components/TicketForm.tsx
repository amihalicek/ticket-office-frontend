import React, { useEffect, useState } from "react";
import { TextField, Button, MenuItem, Box, Typography } from "@mui/material";
import { createTicket, getLines } from "../api/ticketApi";
import type { Line, NewTicket } from "../api/ticketApi";
import { useNavigate } from "react-router-dom";


const TicketForm: React.FC = () => {
  const [form, setForm] = useState<NewTicket>({
    lineId: 0,
    seatNumber: "",
    passengerName: "",
  });
  const [lines, setLines] = useState<Line[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    getLines().then(res => setLines(res.data)).catch(console.error);
  }, []);

  const handleChange = (field: keyof NewTicket) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [field]: field === "lineId" ? Number(e.target.value) : e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.lineId && form.passengerName && form.seatNumber) {
      await createTicket(form);
      setForm({ lineId: 0, seatNumber: "", passengerName: "" });
      navigate("/");
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 400 }}>
      <Typography variant="h6" gutterBottom>Create New Ticket</Typography>

      <TextField
        select
        label="Select Line"
        value={form.lineId}
        onChange={handleChange("lineId")}
        fullWidth
        margin="normal"
        required
      >
        {lines.map((line) => (
          <MenuItem key={line.id} value={line.id}>
            {line.info || `${line.source.name} → ${line.destination.name}`}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        label="Passenger Name"
        value={form.passengerName}
        onChange={handleChange("passengerName")}
        fullWidth
        margin="normal"
        required
      />

      <TextField
        label="Seat Number"
        value={form.seatNumber}
        onChange={handleChange("seatNumber")}
        fullWidth
        margin="normal"
        required
      />

      <Button type="submit" variant="contained" sx={{ mt: 2 }}>
        Create Ticket
      </Button>
    </Box>
  );
};

export default TicketForm;