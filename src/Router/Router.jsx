import { createBrowserRouter } from "react-router-dom";
import Root from "../page/root/Root";
import About from "../page/About";
import App from "../App";
import Hero from "../Hero";
import Lawyer from "../page/Lawyers/Lawyer";
import LawyerDetails from "../page/LawyerDetails/LawyerDetails";
import MyBooking from "../page/MyBooking";
import Blog from "../page/Blog";
import ErrorPage from "../page/ErrorPage";


export const router = createBrowserRouter([
    {
        path: "/",
        element: <Root />,  // Root layout
        children: [
            {
                index: true,  // Default route
                element: <Lawyer />,
                loader: async () => {
                    const res = await fetch("/lawyer.json");
                    return res.json();
                }

            },
            // {
            //     path: '/lawyers',
            //     loader: async () => {
            //         const res = await fetch("../../public/lawyer.json");
            //         return res.json();
            //     },
            //     Component: Lawyer

            // }

            {
                path: '/lawyer/:id',
                element: <LawyerDetails />,
                loader: async () => {
                    const res = await fetch("/lawyer.json");
                    return res.json();
                }
            },
            {
                path: "/my-bookings",  // <-- MyBooking এর path
                element: <MyBooking />,
            },
            {
                path: '/blog',
                loader: async () => {
                    const res = await fetch('/questions.json');
                    return res.json()
                },
                element: <Blog></Blog>
            },
            {
                path: '/contact-us',
                element: <ErrorPage></ErrorPage>
            }

        ],
    },
]);
