import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import {
    FaUser,
    FaSignOutAlt,
    FaTachometerAlt,
    FaBars
} from "react-icons/fa";

import "../styles/navbar.css";


function Navbar({ toggleSidebar }) {


    const navigate = useNavigate();


    const [user, setUser] = useState(
        JSON.parse(localStorage.getItem("user"))
    );



    const logout = ()=>{


        localStorage.removeItem("token");

        localStorage.removeItem("user");


        setUser(null);


        navigate("/login");


    };





    return (

        <nav className="navbar">


            <div className="navbar-left">


                <button

                    className="menu-btn"

                    onClick={toggleSidebar}

                >

                    <FaBars />

                </button>





                <div className="logo">

                    KARTA

                </div>


            </div>








            <div className="nav-links">



                {

                    user &&

                    <Link to="/dashboard">

                        <FaTachometerAlt />

                        Dashboard

                    </Link>

                }






                {

                    user &&

                    <Link to="/profile">

                        <FaUser />

                        Profil

                    </Link>

                }






                {

                    user &&

                    <button

                        className="logout-btn"

                        onClick={logout}

                    >

                        <FaSignOutAlt />

                        Déconnexion


                    </button>


                }



            </div>



        </nav>


    );

}



export default Navbar;