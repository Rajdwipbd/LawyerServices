import React from "react";
import { useNavigate } from "react-router-dom";


const ErrorPage = () => {
    const navigate = useNavigate();

    const goHome = () => {
        navigate("/"); // Homepage route
    };

    return (
        <div className="min-h-screen flex flex-col">

            {/* Error Content */}
            <div className="flex flex-col justify-center items-center flex-grow bg-gray-50">
                <h1 className="text-5xl font-bold text-red-600 mb-4">404</h1>
                <h2 className="text-2xl font-semibold mb-4">Page Not Found</h2>
                <p className="text-gray-600 mb-6 text-center max-w-sm">
                    Sorry, the page you are looking for does not exist or has been moved.
                </p>
                <button
                    onClick={goHome}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md transition duration-300"
                >
                    Go to Homepage
                </button>
            </div>
        </div>
    );
};

export default ErrorPage;
