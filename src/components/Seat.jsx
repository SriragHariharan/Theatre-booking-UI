function Seat({ seatID, isBooked, aislePosition, seatColor }) {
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
        ${aislePosition ? "mr-5" : ""}
        ${isBooked ? "cursor-not-allowed" : "cursor-pointer"}
        w-7 h-7 rounded-md flex justify-center items-center
        m-0.5 text-[7px] font-medium text-white
      `}
    >
      {seatID}
    </span>
  );
}

export default Seat;
