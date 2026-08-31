import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

import "../styles/layout.css";


function Layout() {

    const [isOpen, setIsOpen] = useState(true);


    const toggleSidebar = () => {

        setIsOpen((previousState) => !previousState);

    };


    return (

        <div className="layout">

            <Sidebar
                isOpen={isOpen}
                toggleSidebar={toggleSidebar}
            />


            <div className="main-content">

                <Navbar
                    toggleSidebar={toggleSidebar}
                    isOpen={isOpen}
                />


                <main className="page-content">

                    <Outlet />

                </main>

            </div>

        </div>

    );

}


export default Layout;