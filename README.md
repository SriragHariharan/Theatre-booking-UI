# Theatre seat booking app - [Roadsidecoder](https://www.youtube.com/watch?v=9NV9OhnPKGo) 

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
6. Add Other required components like Header and Legend.
7.