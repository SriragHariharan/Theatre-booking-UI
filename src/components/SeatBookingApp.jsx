import { useState, useEffect } from "react";
import Header from "./Header";
import LegendBar from "./LegendBar";
import Screen from "./Screen";
import Seat from "./Seat";
import BookingCard from "./BookingCard";
function SeatBookingApp({
    movieDetails,
    seatTypes,
    bookedSeats,
    currency,
    onBookingComplete
}) {

    const [selectedSeats, setSelectedSeats] = useState([]);
    const [totalBookingCost, setTotalBookingCost] = useState(0);

    //calculate the total cost of selected seats
    useEffect(() => {
        let totalCost = selectedSeats.reduce((acc, seat) => acc + seat.seatCost, 0);
        setTotalBookingCost(totalCost);
    }, [selectedSeats]);
    
    // handle seat selection
    const handleSelectSeat = (seatID, seatClass) => {
        //can only book max of 6 seats
        if(selectedSeats.length >= 6) return alert("You can only book a maximum of 6 seats.");

        const seatObject = {seatID, seatClass, seatCost: seatTypes[seatClass]?.ticketCost};

        if(selectedSeats.find((seat) => seat.seatID === seatID)) {
            setSelectedSeats(selectedSeats.filter((seat) => seat.seatID !== seatID));
        } else {
            setSelectedSeats([...selectedSeats, seatObject]);
        }
    }

    // handle book seats
    const handleBookNow = () => {
        onBookingComplete(selectedSeats);
        setSelectedSeats([]);
    }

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
                                        isSelected={selectedSeats.find((seat) => seat.seatID === seatID)}
                                        handleSelectSeat={handleSelectSeat} 
                                        seatClass={key}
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
            <BookingCard 
                selectedSeats={selectedSeats?.map((seat) => seat.seatID)} 
                totalBookingCost={totalBookingCost} 
                onBookNow={handleBookNow} />
            {/* book seats button */}
        </div>
    )
}

export default SeatBookingApp