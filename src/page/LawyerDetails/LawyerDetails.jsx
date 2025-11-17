import React from 'react';
import { useLoaderData, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useNavigate } from "react-router-dom";

const LawyerDetails = () => {
    const { id } = useParams();
    const data = useLoaderData();
    const navigate = useNavigate();
    const lowyer = data.find(item => item.id === parseInt(id));

    if (!lowyer) {
        return <p className="text-center text-red-500 text-xl">Lawyer not found!</p>;
    }

    const { name, license_no, expert_on, availability, consultation_fee, experience, img } = lowyer;
    const idd = lowyer.id;

    const handleClick = () => {
        // 1️⃣ load existing array or empty array
        const stored = JSON.parse(localStorage.getItem("myData")) || [];

        // 2️⃣ check if this lawyer is already booked
        const exists = stored.find(item => item.lawyerId === idd);
        if (exists) {
            toast.error("You already booked this lawyer! Please Check My-Booking Option");
            return;
        }

        // 3️⃣ create new booking object
        const newBooking = {
            lawyerId: idd,
            name: name,
            fee: consultation_fee
        };

        // 4️⃣ push new booking to array
        stored.push(newBooking);

        // 5️⃣ save updated array to localStorage
        localStorage.setItem("myData", JSON.stringify(stored));

        toast.success("Appointment Saved!");
        navigate("/my-bookings");
    };

    return (
        <div>
            {/* Top Section */}
            <section className='bg-[rgba(15,15,15,0.05)] rounded-2xl p-8 mx-8 mt-4'>
                <h1 className='font-semibold text-center text-2xl'>Lawyer’s Profile Details</h1>
                <p className='opacity-80 text-center px-4 mx-5'>
                    Lorem ipsum dolor sit amet consectetur. Sit enim blandit orci tortor amet ut.
                </p>
            </section>

            {/* Card Section */}
            <section className='border-2 my-4 mx-8 rounded-2xl'>
                <div className='p-8'>
                    <div className='flex box-content'>
                        <div className='w-1/2'>
                            <img src={img} alt="" className='max-w-80 max-h-70 px-4 mx-auto' />
                        </div>
                        <div className='w-1/2 px-2 flex flex-col gap-3 justify-start items-start'>
                            <span className="badge badge-warning">{experience} years experience</span>
                            <h1 className='text-xl font-bold'>{name}</h1>
                            <p className='opacity-80'>Expert On: {expert_on}</p>
                            <p><span className='opacity-80'>License No:</span> {license_no}</p>
                            <p>Availability: {availability}</p>
                            <p>Consultation Fee: {consultation_fee} <span>Taka</span></p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Booking Section */}
            <section className='space-y-4 p-8 mx-8'>
                <h3 className='text-center font-semibold text-2xl'>Book an Appointment</h3>

                <div className='flex justify-between px-2 font-semibold'>
                    <p>Availability</p>
                    <p className='bg-[#09982F33] text-[#09982F] px-3.5 py-1.5 rounded-2xl'>
                        Lawyer Available Today
                    </p>
                </div>

                <p className='text-[rgba(255,160,0,1)] text-center bg-[#FFA0001A] rounded-xl py-2 md:mx-24'>
                    <small>
                        Due to high patient volume, we are currently accepting appointments for today only.
                    </small>
                </p>

                <button
                    className='w-full py-2 bg-[#0EA106] text-white rounded-lg'
                    onClick={handleClick}
                >
                    Book Appointment Now
                </button>
            </section>
        </div>
    );
};

export default LawyerDetails;
