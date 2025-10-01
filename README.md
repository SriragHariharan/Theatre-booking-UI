# Theatre seat booking app
A responsive movie theatre seat booking app built with React and Tailwind CSS. Users can view seat layouts, select up to 6 seats, see pricing by category, view a booking summary, and confirm their booking—all with an intuitive UI inspired by platforms like BookMyShow.


## 🚀 Features

* 🎬 **Movie & Theatre Info** – Displays movie name, language, theatre, date, and time
* 🪑 **Interactive Seat Layout** – Visually select seats based on availability
* ✅ **Seat Selection** – Choose up to 6 seats with instant visual feedback
* ❌ **Unavailable Seats** – Clearly shows already booked seats as disabled
* 🎨 **Seat Categories** – Silver, Gold, VIP, etc., with unique colors and pricing
* 💰 **Live Pricing** – Calculates total cost in real-time as seats are selected
* 📋 **Booking Summary** – Shows selected seats and total amount before booking
* 📱 **Responsive UI** – Optimized for mobile, tablet, and desktop devices
* 🧭 **Legend Bar** – Quick reference for seat types and prices
* 📦 **Component-Based Architecture** – Built using reusable and maintainable React components


## Steps and approaches 
1. Install vite react app 
2. Install tailwind css 
3. Describe the components needed before starting to code 
4. Create a dummy json data with number of rows and columns per class
```javascript
const seatTypes = {
  silver: { name: "Silver", code: "S", price: 100, rows: 8, seatsPerRow: 15, aislePosition: 7, seatColor:"blue", ticketCost: 120 },
  gold: { name: "Gold", code: "G", price: 200, rows: 4, seatsPerRow: 13, aislePosition: 5, seatColor: "yellow", ticketCost: 150 },
  vip: { name: "VIP", code: "V", price: 300, rows: 1, seatsPerRow: 4, aislePosition: 0, seatColor: "rose", ticketCost: 300 },
}
```

5. Traverse thru the object and build rows and then build seats with each seat having unique ID 
6. Add Other required components like Header, footer and Legend.
7. Add functionality to select seats and to book seats

## Running the app

1. Download the app in local `git pull https://github.com/SriragHariharan/Theatre-booking-UI.git `
2. Install dependencies `npm install`
3. Run the App `npm run dev` 

The app will run successfully on port: `http://localhost:5173/` 

[🖼️Screenshots Here](https://photos.app.goo.gl/tKv7eQAhhhwCUzSM8)