import React from 'react';
import StatsSection from './StatsSection';

const Services = () => {
    return (
        <div>
            <div className='text-center'>
                <h2 className='font-semibold text-2xl'>We Provide Best Law Services</h2>
                <p className='opacity-80'>Our platform connects you with verified, experienced Lawyers across various specialities — all at your convenience. </p>
            </div>
            <div>
                <StatsSection></StatsSection>
            </div>
        </div>
    );
};

export default Services;