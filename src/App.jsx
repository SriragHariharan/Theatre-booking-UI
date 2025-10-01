import SeatBookingApp from "./components/SeatBookingApp"

// demo data for seat booking
const seatTypes = {
  silver: { name: "Silver", code: "S", price: 100, rows: 8, seatsPerRow: 15, aislePosition: 7, seatColor:"blue", ticketCost: 120 },
  gold: { name: "Gold", code: "G", price: 200, rows: 4, seatsPerRow: 13, aislePosition: 5, seatColor: "yellow", ticketCost: 150 },
  vip: { name: "VIP", code: "V", price: 300, rows: 1, seatsPerRow: 4, aislePosition: 0, seatColor: "rose", ticketCost: 300 },
}

const bookedSeats = ["S 701","S 715","S 708"];

const currency = "INR";

const title = "Priya Cinemas";

const subTitle = "Dolby at 7.1";

const onBookingComplete = () => {};

function App() {
  return (
    <div>
      <SeatBookingApp 
        seatTypes={seatTypes} 
        bookedSeats={bookedSeats} 
        currency={currency} 
        title={title} 
        subTitle={subTitle} 
        onBookingComplete={onBookingComplete} 
      />
    </div>
  )
}

export default App