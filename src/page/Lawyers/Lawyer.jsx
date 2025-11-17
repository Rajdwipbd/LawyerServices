import React, { useState } from 'react';  // <-- useState add
import { useLoaderData } from 'react-router-dom';
import Hero from '../../Hero';
import SingleLawyer from './SingleLawyer';
import Services from '../../components/Services';

const Lawyer = () => {
    const lawyerData = useLoaderData() || [];
    const [showAll, setShowAll] = useState(false);  // <-- state add

    const visibleLawyers = showAll ? lawyerData : lawyerData.slice(0, 6);

    return (
        <div>
            <div className='mb-4'>
                <Hero></Hero>
                <div className='text-center mx-10 px-4 py-4'>
                    <h1 className='text-4xl font-bold'>Our Best Lawyers</h1>
                    <p>Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
                </div>

                {/* grid layout */}
                <div className='md:grid grid-cols-2 gap-2'>
                    {
                        visibleLawyers.map(lawyers => (
                            <SingleLawyer key={lawyers.id} lawyers={lawyers}></SingleLawyer>
                        ))
                    }
                </div>

                {/* Show More button */}
                {!showAll && (
                    <div className="flex justify-center mt-4">
                        <button
                            onClick={() => setShowAll(true)}
                            className='btn btn-wide rounded-3xl bg-[#0EA106] text-white'
                        >
                            Show More
                        </button>
                    </div>
                )}
            </div>

            <div>
                <Services></Services>
            </div>
        </div>
    );
};

export default Lawyer;
