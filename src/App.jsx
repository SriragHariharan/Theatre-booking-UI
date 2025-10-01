import { useState } from "react";
import SeatBookingApp from "./components/SeatBookingApp"

// demo data for seat booking
const movieDetails = {
  movieName: "Jawan",
  language: "Hindi, 2D",
  theatreName: "Priya Cinemas",
  date: "Oct 2, 2025",
  time: "7:15 PM"
}

const seatTypes = {
  silver: { name: "Silver", code: "S", price: 100, rows: 8, seatsPerRow: 15, aislePosition: 7, seatColor:"blue", ticketCost: 120 },
  gold: { name: "Gold", code: "G", price: 200, rows: 4, seatsPerRow: 13, aislePosition: 5, seatColor: "yellow", ticketCost: 150 },
  vip: { name: "VIP", code: "V", price: 300, rows: 1, seatsPerRow: 4, aislePosition: 0, seatColor: "rose", ticketCost: 300 },
}

const currency = {code:"INR", symbol:"₹"};


function App() {
  const [bookedSeats, setBookedSeats] = useState(["S 701","S 715","S 708"]);
  const onBookingComplete = (bookedSeatsList) => {
    const bookedSeatIDs = bookedSeatsList.map(seat => seat.seatID);
    setBookedSeats([...bookedSeats, ...bookedSeatIDs]);
  };

  return (
    <div>
      <SeatBookingApp 
        movieDetails={movieDetails}
        seatTypes={seatTypes} 
        bookedSeats={bookedSeats} 
        currency={currency} 
        onBookingComplete={onBookingComplete} 
      />
    </div>
  )
}

export default App