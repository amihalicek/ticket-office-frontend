import axios from "axios";

export interface Line {
  id: number;
  source: { name: string };
  destination: { name: string };
  info?: string; // assuming it's used in UI
}

export interface Ticket {
  id: number;
  lineName: string;
  seatNumber: string;
  passengerName: string;
  pricePaid: number;
  purchaseTime: string;
}

export interface NewTicket {
  lineId: number;
  seatNumber: string;
  passengerName: string;
}

const BASE_URL = "http://localhost:8080/api/v1";

// Add your basic auth credentials here if needed
const basicAuth = {
  username: "abysalto",
  password: "abysalto",
};

export const getLines = () => axios.get<Line[]>(`${BASE_URL}/lines`, { auth: basicAuth });

export const getTickets = () => axios.get<Ticket[]>(`${BASE_URL}/tickets`, { auth: basicAuth });

export const createTicket = (ticket: NewTicket) =>
  axios.post(`${BASE_URL}/tickets`, ticket, { auth: basicAuth });