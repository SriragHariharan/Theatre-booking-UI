function Seat({ seatID, isBooked, aislePosition, seatColor }) {
  console.log(seatID, isBooked, aislePosition);

const getSeatColor = () => {
  if (isBooked) return "bg-gray-400";

  switch (seatColor?.toLowerCase()) {
    case "blue":
      return "bg-blue-500 hover:bg-blue-600";        
    case "yellow":
      return "bg-yellow-500 hover:bg-yellow-600";      
    case "rose":
      return "bg-rose-500 hover:bg-rose-600";        
    case "orange":
      return "bg-orange-500 hover:bg-orange-600";    
    default:
      return "bg-blue-500 hover:bg-blue-600";        
  }
};


  const seatColorClass = getSeatColor();

  return (
    <span
      title={seatID}
      className={`
        ${seatColorClass}
        ${aislePosition ? "mr-8" : ""}
        ${isBooked ? "cursor-not-allowed" : "cursor-pointer"}
        w-12 h-12 rounded-xl flex justify-center items-center
        m-1 text-xs font-semibold text-white shadow-md transition-all duration-200
      `}
    >
      {seatID}
    </span>
  );
}

export default Seat;
