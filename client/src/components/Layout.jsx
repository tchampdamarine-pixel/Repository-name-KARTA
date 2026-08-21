import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

import "../styles/layout.css";


function Layout(){


    const [isOpen,setIsOpen] = useState(true);



    const toggleSidebar = () => {

        setIsOpen(!isOpen);

    };



    return (

        <div className="layout">


            <Sidebar 
                isOpen={isOpen}
            />



            <div className="main-content">


                <Navbar 
                    toggleSidebar={toggleSidebar}
                />


                <main className="page-content">

                    <Outlet />

                </main>


            </div>


        </div>

    );

}


export default Layout;