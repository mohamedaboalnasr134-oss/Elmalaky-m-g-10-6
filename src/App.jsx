import React from 'react'
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom"
import { Button } from '@heroui/react';
import Home from './pages/home/Home';
import About from './pages/about/About';
import Contest from './pages/contest/Contest';
import NotFound from './notFound/NotFound';
import LayOut from './component/layout/LayOut';


export default function App() {
    const router = createBrowserRouter([
        {
            path: "", element: <LayOut />, children: [
                { index: true, element: <Navigate to={"/home"} /> },
                { path: "/home", element: <Home /> },
                { path: "/about", element: <About /> },
                { path: "/contest", element: <Contest /> },
                { path: "*", element: <NotFound /> },
            ]
        }
    ])

    return (
        <>
            <RouterProvider router={router} />
        </>
    )
}
