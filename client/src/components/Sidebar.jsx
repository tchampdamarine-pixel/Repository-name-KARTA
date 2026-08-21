import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
    FaTachometerAlt,
    FaFileAlt,
    FaBoxOpen,
    FaSearch,
    FaHandshake,
    FaCheckCircle,
    FaBell,
    FaUser,
    FaSignOutAlt
} from "react-icons/fa";

import {
    getNotifications
} from "../services/notificationService";

import "../styles/sidebar.css";


function Sidebar({ isOpen = true }) {

    const navigate = useNavigate();

    const [unreadCount, setUnreadCount] = useState(0);


    // =====================================
    // CHARGER LES NOTIFICATIONS
    // =====================================

    useEffect(() => {

        loadUnreadNotifications();

    }, []);


    const loadUnreadNotifications = async () => {

        try {

            const response =
                await getNotifications();

            const notifications =
                Array.isArray(response.data)
                    ? response.data
                    : [];


            const unread =
                notifications.filter(
                    (notification) =>
                        Number(notification.is_read) === 0
                ).length;


            setUnreadCount(unread);

        } catch (error) {

            console.log(
                "Erreur chargement notifications sidebar :",
                error
            );

        }

    };


    // =====================================
    // DÉCONNEXION
    // =====================================

    const logout = () => {

        localStorage.removeItem("token");

        localStorage.removeItem("user");

        navigate("/login");

    };


    // =====================================
    // AFFICHAGE
    // =====================================

    return (

        <aside
            className={
                isOpen
                    ? "sidebar open"
                    : "sidebar closed"
            }
        >


            {/* =====================================
                LOGO
            ===================================== */}

            <div className="sidebar-logo">

                <h2>
                    KARTA
                </h2>

            </div>


            {/* =====================================
                MENU
            ===================================== */}

            <nav className="sidebar-menu">


                {/* DASHBOARD */}

                <NavLink to="/dashboard">

                    <FaTachometerAlt />

                    <span>
                        Dashboard
                    </span>

                </NavLink>


                {/* PIÈCES PERDUES */}

                <NavLink to="/lost-document">

                    <FaFileAlt />

                    <span>
                        Pièces perdues
                    </span>

                </NavLink>


                {/* PIÈCES RETROUVÉES */}

                <NavLink to="/found-document">

                    <FaBoxOpen />

                    <span>
                        Pièces retrouvées
                    </span>

                </NavLink>


                {/* RECHERCHE */}

                <NavLink to="/search-document">

                    <FaSearch />

                    <span>
                        Recherche
                    </span>

                </NavLink>


                {/* CORRESPONDANCES */}

                <NavLink to="/matches">

                    <FaCheckCircle />

                    <span>
                        Mes correspondances
                    </span>

                </NavLink>


                {/* RÉCUPÉRATION */}

                <NavLink to="/recovery">

                    <FaHandshake />

                    <span>
                        Récupération
                    </span>

                </NavLink>


                {/* VALIDATION DE REMISE */}

                <NavLink to="/validate-recovery">

                    <FaCheckCircle />

                    <span>
                        Valider une remise
                    </span>

                </NavLink>


                {/* NOTIFICATIONS */}

                <NavLink to="/notifications">

                    <FaBell />

                    <span>
                        Notifications
                    </span>


                    {/* COMPTEUR */}

                    {unreadCount > 0 && (

                        <span className="sidebar-notification-badge">

                            {unreadCount}

                        </span>

                    )}

                </NavLink>


                {/* PROFIL */}

                <NavLink to="/profile">

                    <FaUser />

                    <span>
                        Profil
                    </span>

                </NavLink>


                {/* DÉCONNEXION */}

                <button
                    className="logout-sidebar"
                    onClick={logout}
                >

                    <FaSignOutAlt />

                    <span>
                        Déconnexion
                    </span>

                </button>


            </nav>

        </aside>

    );

}


export default Sidebar;

