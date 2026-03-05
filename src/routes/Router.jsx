import { createBrowserRouter } from "react-router";
import Home from "../pages/home/Home.jsx";
import RootLayOut from "../layout/RootLayOut.jsx";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: RootLayOut,
        children: [
            {
                index: true,
                Component: Home
            }
        ]
    }
]);