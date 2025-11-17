import React from 'react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
    const navigate = useNavigate();
    return (
        <div className='m-4'>
            <div
                className="hero min-h-screen rounded-xl overflow-hidden"
                style={{
                    backgroundImage: `url('../../image/banner-img-1.png')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            >
                <div className="hero-overlay"></div>
                <div className="hero-content text-neutral-content text-center">
                    <div className="max-w-[917px] my-6">
                        <h1 className="mb-5  text-4xl font-bold">It avoids subjective claims or exaggeration that might raise red flags legally</h1>
                        <p className="my-5 ">
                            Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
                        </p>
                        <button className="btn btn-primary" onClick={() => navigate('/about')}>Get Started</button>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;