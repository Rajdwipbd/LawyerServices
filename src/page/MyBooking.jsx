import React, { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";
import { Link } from "react-router-dom";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const MyBooking = () => {
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        const stored = JSON.parse(localStorage.getItem("myData")) || [];
        setBookings(stored);
    }, []);

    const totalFee = bookings.reduce((sum, b) => sum + b.fee, 0);

    // Remove single booking
    const handleRemove = (id) => {
        const updated = bookings.filter(b => b.lawyerId !== id);
        setBookings(updated);
        localStorage.setItem("myData", JSON.stringify(updated));
    };

    const data = {
        labels: bookings.map((b) => b.name),
        datasets: [
            {
                label: "Consultation Fee",
                data: bookings.map((b) => b.fee),
                backgroundColor: "rgba(54, 162, 235, 0.7)",
                borderColor: "rgba(54, 162, 235, 1)",
                borderWidth: 1,
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: { position: "top" },
            title: { display: true, text: "Booked Lawyers & Fees" },
        },
        scales: {
            x: { ticks: { font: { size: 14 }, color: "#000" } },
            y: { beginAtZero: true, ticks: { stepSize: 500, font: { size: 14 }, color: "#000" } },
        },
    };

    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-4 text-center">My Bookings</h1>

            {bookings.length > 0 ? (
                <>
                    <Bar data={data} options={options} />
                    <p className="mt-4 text-center text-lg font-semibold">
                        Total Fee: {totalFee} Taka
                    </p>

                    {/* Remove buttons */}
                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-2">
                        {bookings.map((b) => (
                            <div
                                key={b.lawyerId}
                                className="flex justify-between items-center bg-gray-100 px-4 py-2 rounded-lg"
                            >
                                <span>{b.name} - {b.fee} Taka</span>
                                <button
                                    className="px-2 py-1 bg-red-500 text-white rounded"
                                    onClick={() => handleRemove(b.lawyerId)}
                                >
                                    Remove
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Payment Button at the bottom */}
                    <div className="text-center mt-6">
                        <button
                            className="w-1/2 md:w-1/3 lg:w-1/4 px-6 py-3 bg-green-500 text-white rounded-lg text-lg font-semibold hover:bg-green-600 transition"
                            onClick={() => alert('Payment functionality coming soon!')}
                        >
                            Payment
                        </button>
                    </div>
                </>
            ) : (
                <p className="text-center text-gray-500">No bookings yet!</p>
            )}

            <div className="text-center my-3">
                <Link to="/">
                    <button className="btn btn-primary">Go Back Home</button>
                </Link>
            </div>
        </div>
    );
};

export default MyBooking;
