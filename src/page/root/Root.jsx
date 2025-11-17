import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Lawyer from "../Lawyers/Lawyer";

const Root = () => {
    return (
        <div>
            <Navbar />
            {/* এখানে child route render হবে */}
            <Outlet />
            <Footer />

        </div>
    );
};

export default Root;
