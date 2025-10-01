export default function LegendBar({ seatTypes, currency }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 mt-6 px-4 py-3 bg-gray-100 rounded-md shadow-sm">
      
      {/* Static Legends: Selected & Booked */}
      <LegendItem label="Selected" colorClass="bg-green-500" />
      <LegendItem label="Booked" colorClass="bg-gray-400" />

      {/* Dynamic Legends from seatTypes */}
      {Object.entries(seatTypes).map(([key, type]) => (
        <LegendItem
          key={key}
          label={`${type.name} - ${currency?.symbol} ${type.ticketCost}`}
          colorClass={getTailwindColor(type.seatColor)}
        />
      ))}
    </div>
  );
}

function LegendItem({ label, colorClass }) {
  return (
    <div className="flex items-center space-x-2 text-sm text-gray-700">
      <span className={`w-4 h-4 inline-block rounded ${colorClass}`} />
      <span>{label}</span>
    </div>
  );
}

function getTailwindColor(colorName = "blue") {
  switch (colorName.toLowerCase()) {
    case "blue":
      return "bg-blue-500";
    case "yellow":
      return "bg-yellow-500";
    case "rose":
      return "bg-rose-500";
    case "orange":
      return "bg-orange-500";
    case "purple":
      return "bg-purple-500";
    default:
      return "bg-blue-500";
  }
}
