export default function BookingCard({ selectedSeats = [], totalBookingCost = 0, onBookNow }) {
    return (
        <div className="w-full mx-auto shadow-md rounded-md p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between">
        
        {/* Left section: Selected Seats Info */}
        <div>
            <h2 className="text-lg font-semibold text-gray-800">
            {selectedSeats.length > 0
                ? `${selectedSeats.length} seat${selectedSeats.length > 1 ? "s" : ""} selected`
                : "No seats selected"}
            </h2>

            {selectedSeats.length > 0 && (
            <p className="text-sm text-gray-600 mt-1 break-all">
                {selectedSeats.join(", ")}
            </p>
            )}
        </div>

        {/* Right section: Price and Book Now */}
        <div className="flex items-center gap-4 justify-between sm:justify-end w-full sm:w-auto">
            {/* Total Amount */}
            <div className="text-right">
                <p className="text-sm text-gray-500">Total</p>
                <p className="text-xl font-bold text-gray-700">₹{totalBookingCost}</p>
            </div>

            {/* Book Now Button */}
            <button
                onClick={onBookNow}
                disabled={selectedSeats.length === 0}
                className={`
                    px-5 py-2 rounded-md text-white font-semibold transition
                    ${selectedSeats.length === 0
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-gray-600 hover:bg-gray-700"}
                `}
            >
            Book Now
            </button>
        </div>
        </div>
    );
}
