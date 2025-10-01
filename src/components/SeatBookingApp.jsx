import Header from "./Header";
import LegendBar from "./LegendBar";
import Screen from "./Screen";
import Seat from "./Seat";
function SeatBookingApp({
    movieDetails,
    seatTypes,
    bookedSeats,
    currency,
    onBookingComplete
}) {

  return (
    <div className="bg-gray-50 min-h-screen">
        {/* title */}
        <Header 
            movieName={movieDetails?.movieName} 
            language={movieDetails?.language} 
            theatreName={movieDetails?.theatreName} 
            time={movieDetails?.time} 
            date={movieDetails?.date}  
        />
        {/* screen */}
        <Screen />
        {/* seats map */}
        <div>
        {
            // Loop through each seat type (e.g., regular, gold, vip)
            Object.entries(seatTypes).map(([key, value]) => (
            <div key={key} className="my-4">
                {
                // Loop through each row defined for that seat type
                Array(value?.rows).fill(0).map((row, rowIndex) => (
                    <div
                    key={rowIndex}
                    className="flex flex-row items-center justify-center"
                    >
                    {
                        // Generate seats per row
                        Array(value?.seatsPerRow).fill(0).map((_, seatIndex) => {
                        const seatRow = rowIndex + 1;
                        const seatNumber = String(seatIndex + 1).padStart(2, '0');
                        const seatID = `${value?.code} ${seatRow}${seatNumber}`;
                        return (
                            <Seat
                            key={seatID}
                            seatID={seatID}
                            isBooked={bookedSeats.includes(seatID)}
                            aislePosition={seatIndex + 1 === value?.aislePosition}
                            seatColor={value?.seatColor}
                            />
                        );
                        })
                    }
                    </div>
                ))
                }
            </div>
            ))
        }
        </div>


        {/* legends/menu */}
        <LegendBar seatTypes={seatTypes} currency={currency} />
        {/* booking summary  */}
        {/* book seats button */}
    </div>
  )
}

export default SeatBookingApp