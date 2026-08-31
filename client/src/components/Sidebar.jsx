import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import { useTranslation } from "react-i18next";

import {
    getNotifications
} from "../services/notificationService";

import "../styles/sidebar.css";


function Sidebar({ isOpen = true, toggleSidebar }) {

    const navigate = useNavigate();

    const { t } = useTranslation();

    const [unreadCount, setUnreadCount] = useState(0);


    // =====================================
    // CHARGER LES NOTIFICATIONS
    // =====================================

    useEffect(() => {

        loadUnreadNotifications();

    }, []);


    const loadUnreadNotifications = async () => {

        try {

            const response = await getNotifications();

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
    // DECONNEXION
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

                    <svg
                        viewBox="0 0 24 24"
                        width="18"
                        height="18"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <rect
                            x="3"
                            y="3"
                            width="7"
                            height="7"
                        />

                        <rect
                            x="14"
                            y="3"
                            width="7"
                            height="7"
                        />

                        <rect
                            x="3"
                            y="14"
                            width="7"
                            height="7"
                        />

                        <rect
                            x="14"
                            y="14"
                            width="7"
                            height="7"
                        />
                    </svg>

                    <span>
                        {t("sidebar.dashboard")}
                    </span>

                </NavLink>


                {/* PIECES PERDUES */}

                <NavLink to="/lost-document">

                    <svg
                        viewBox="0 0 24 24"
                        width="18"
                        height="18"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <rect
                            x="4"
                            y="3"
                            width="16"
                            height="18"
                            rx="2"
                        />

                        <line
                            x1="8"
                            y1="8"
                            x2="16"
                            y2="8"
                        />

                        <line
                            x1="8"
                            y1="12"
                            x2="16"
                            y2="12"
                        />

                        <line
                            x1="8"
                            y1="16"
                            x2="13"
                            y2="16"
                        />
                    </svg>

                    <span>
                        {t("sidebar.lostDocuments")}
                    </span>

                </NavLink>


                {/* PIECES RETROUVEES */}

                <NavLink to="/found-document">

                    <svg
                        viewBox="0 0 24 24"
                        width="18"
                        height="18"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <rect
                            x="3"
                            y="5"
                            width="18"
                            height="14"
                            rx="2"
                        />

                        <path d="M7 12h10" />

                        <path d="M12 8v8" />
                    </svg>

                    <span>
                        {t("sidebar.foundDocuments")}
                    </span>

                </NavLink>


                {/* RECHERCHE */}

                <NavLink to="/search-document">

                    <svg
                        viewBox="0 0 24 24"
                        width="18"
                        height="18"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <circle
                            cx="10.5"
                            cy="10.5"
                            r="6.5"
                        />

                        <line
                            x1="16"
                            y1="16"
                            x2="21"
                            y2="21"
                        />
                    </svg>

                    <span>
                        {t("sidebar.search")}
                    </span>

                </NavLink>


                {/* CORRESPONDANCES */}

                <NavLink to="/matches">

                    <svg
                        viewBox="0 0 24 24"
                        width="18"
                        height="18"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <path d="M20 6L9 17l-5-5" />
                    </svg>

                    <span>
                        {t("sidebar.matches")}
                    </span>

                </NavLink>


                {/* RECUPERATION */}

                <NavLink to="/recovery">

                    <svg
                        viewBox="0 0 24 24"
                        width="18"
                        height="18"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <path d="M20 11a8 8 0 0 0-14.9-4" />

                        <path d="M4 5v5h5" />

                        <path d="M4 13a8 8 0 0 0 14.9 4" />

                        <path d="M20 19v-5h-5" />
                    </svg>

                    <span>
                        {t("sidebar.recovery")}
                    </span>

                </NavLink>


                {/* VALIDATION */}

                <NavLink to="/validate-recovery">

                    <svg
                        viewBox="0 0 24 24"
                        width="18"
                        height="18"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <circle
                            cx="12"
                            cy="12"
                            r="9"
                        />

                        <path d="M8 12l3 3 5-6" />
                    </svg>

                    <span>
                        {t("sidebar.validateRecovery")}
                    </span>

                </NavLink>


                {/* NOTIFICATIONS */}

                <NavLink to="/notifications">

                    <svg
                        viewBox="0 0 24 24"
                        width="18"
                        height="18"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <path
                            d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"
                        />

                        <path d="M10 21h4" />
                    </svg>

                    <span>
                        {t("sidebar.notifications")}
                    </span>


                    {unreadCount > 0 && (

                        <span className="sidebar-notification-badge">

                            {unreadCount}

                        </span>

                    )}

                </NavLink>


                {/* PROFIL */}

                <NavLink to="/profile">

                    <svg
                        viewBox="0 0 24 24"
                        width="18"
                        height="18"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <circle
                            cx="12"
                            cy="8"
                            r="4"
                        />

                        <path
                            d="M4 21c0-4 3-7 8-7s8 3 8 7"
                        />
                    </svg>

                    <span>
                        {t("sidebar.profile")}
                    </span>

                </NavLink>


                {/* DECONNEXION */}

                <button
                    type="button"
                    className="logout-sidebar"
                    onClick={logout}
                >

                    <svg
                        viewBox="0 0 24 24"
                        width="18"
                        height="18"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <path d="M10 17l5-5-5-5" />

                        <path d="M15 12H3" />

                        <path d="M21 19V5a2 2 0 0 0-2-2h-6" />
                    </svg>

                    <span>
                        {t("sidebar.logout")}
                    </span>

                </button>


            </nav>

        </aside>

    );

}


export default Sidebar;

