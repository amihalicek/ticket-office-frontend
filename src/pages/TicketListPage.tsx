import React, { useEffect, useState } from "react";
import { getTickets } from "../api/ticketApi";
import {
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
} from "@mui/material";

interface Ticket {
  id?: number;
  lineName: string;
  pricePaid: number;
  seatNumber: string;
  passengerName: string;
  purchaseTime: string;
}

const TicketListPage: React.FC = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTickets()
      .then((res) => setTickets(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <CircularProgress />;

  return (
    <div>
      <Typography variant="h5" gutterBottom>
        Tickets
      </Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Line Name</TableCell>
              <TableCell>Passenger</TableCell>
              <TableCell>Seat</TableCell>
              <TableCell>Price Paid</TableCell>
              <TableCell>Purchase Time</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {tickets.map((ticket) => (
              <TableRow key={ticket.id}>
                <TableCell>{ticket.id}</TableCell>
                <TableCell>{ticket.lineName}</TableCell>
                <TableCell>{ticket.passengerName}</TableCell>
                <TableCell>{ticket.seatNumber}</TableCell>
                <TableCell>{ticket.pricePaid} €</TableCell>
                <TableCell>{ticket.purchaseTime}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default TicketListPage;