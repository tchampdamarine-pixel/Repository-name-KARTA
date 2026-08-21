import { NavLink } from "react-router-dom";

import {
    FaTachometerAlt,
    FaUsers,
    FaHandshake,
    FaMapMarkerAlt,
    FaChartBar,
    FaCog
} from "react-icons/fa";

import "./AdminSidebar.css";



function AdminSidebar(){


    return (


        <aside className="admin-sidebar">


            <div className="admin-logo">

                <h2>
                    KRATA ADMIN
                </h2>

            </div>



            <nav>



                <NavLink to="/admin">

                    <FaTachometerAlt />

                    Dashboard

                </NavLink>




                <NavLink to="/admin/users">

                    <FaUsers />

                    Utilisateurs

                </NavLink>




                <NavLink to="/admin/matches">

                    <FaHandshake />

                    Correspondances

                </NavLink>




                <NavLink to="/admin/handover-points">

                    <FaMapMarkerAlt />

                    Points de remise

                </NavLink>




                <NavLink to="/admin/reports">

                    <FaChartBar />

                    Rapports

                </NavLink>




                <NavLink to="/admin/settings">

                    <FaCog />

                    Paramètres

                </NavLink>



            </nav>


        </aside>


    );


}


export default AdminSidebar;