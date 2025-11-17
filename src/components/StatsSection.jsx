import React from "react";
import CountUp from "react-countup";

const StatsSection = () => {
    const stats = [
        {
            img: "../../image/success-doctor.png",
            number: 199,
            label: "Total Lawyers",
        },
        {
            img: "../../image/success-review.png",
            number: 467,
            label: "Total Reviews",
        },
        {
            img: "../../image/success-patients.png",
            number: 1900,
            label: "Cases Handled",
        },
        {
            img: "../../image/success-staffs.png",
            number: 300,
            label: "Total Staffs",
        },
    ];

    return (
        <section className="bg-gray-50 py-12 mx-4">
            <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                {stats.map((item, index) => (
                    <div
                        key={index}
                        className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition duration-300"
                    >
                        <div className="flex justify-center mb-3">
                            <img
                                src={item.img}
                                alt={item.label}
                                className="w-12 h-12 object-contain"
                            />
                        </div>

                        {/* CountUp animation */}
                        <h3 className="text-3xl font-bold text-gray-800">
                            <CountUp end={item.number} duration={2.5} />+
                        </h3>

                        <p className="text-gray-500 mt-1">{item.label}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default StatsSection;