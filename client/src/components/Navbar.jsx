import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import { useTranslation } from "react-i18next";

import { useTheme } from "../context/ThemeContext.jsx";

import "../styles/navbar.css";


function Navbar({ toggleSidebar, isOpen }) {

    const navigate = useNavigate();

    const { t, i18n } = useTranslation();

    const {
        darkMode,
        toggleDarkMode
    } = useTheme();


    const [user, setUser] = useState(
        JSON.parse(localStorage.getItem("user"))
    );


    // =====================================
    // CHANGEMENT DE LANGUE
    // =====================================
const changeLanguage = async (language) => {

    try {

        await i18n.changeLanguage(language);

        localStorage.setItem(
            "language",
            language
        );

        console.log(
            "Langue actuelle :",
            i18n.language
        );

    } catch (error) {

        console.error(
            "Erreur changement de langue :",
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

        setUser(null);

        navigate("/login");

    };


    // =====================================
    // AFFICHAGE
    // =====================================

    return (

        <nav className="navbar">


            {/* =====================================
                PARTIE GAUCHE
            ===================================== */}

            <div className="navbar-left">


                {/* =====================================
                    BOUTON HAMBURGER / CROIX
                ===================================== */}

                <div className="menu-controls">

                    <button
                        type="button"
                        className="menu-btn"
                        onClick={toggleSidebar}
                        aria-label={
                            isOpen
                                ? "Fermer le menu"
                                : "Ouvrir le menu"
                        }
                    >

                        {isOpen ? (

                            /* CROIX */

                            <svg
                                viewBox="0 0 24 24"
                                width="22"
                                height="22"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                            >

                                <line
                                    x1="6"
                                    y1="6"
                                    x2="18"
                                    y2="18"
                                />

                                <line
                                    x1="18"
                                    y1="6"
                                    x2="6"
                                    y2="18"
                                />

                            </svg>

                        ) : (

                            /* HAMBURGER */

                            <svg
                                viewBox="0 0 24 24"
                                width="22"
                                height="22"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                            >

                                <line
                                    x1="4"
                                    y1="6"
                                    x2="20"
                                    y2="6"
                                />

                                <line
                                    x1="4"
                                    y1="12"
                                    x2="20"
                                    y2="12"
                                />

                                <line
                                    x1="4"
                                    y1="18"
                                    x2="20"
                                    y2="18"
                                />

                            </svg>

                        )}

                    </button>

                </div>


                {/* =====================================
                    LOGO
                ===================================== */}

                <div className="logo">

                    KARTA

                </div>


            </div>


            {/* =====================================
                LIENS NAVIGATION
            ===================================== */}

            <div className="nav-links">


                {/* =====================================
                    DASHBOARD
                ===================================== */}

                {user && (

                    <Link to="/dashboard">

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

                        {t("navbar.dashboard")}

                    </Link>

                )}


                {/* =====================================
                    PROFIL
                ===================================== */}

                {user && (

                    <Link to="/profile">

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

                        {t("navbar.profile")}

                    </Link>

                )}


                {/* =====================================
                    LANGUE
                ===================================== */}

                <div className="language-selector">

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

                        <path d="M3 12h18" />

                        <path d="M12 3c3 3 3 15 0 18" />

                        <path d="M12 3c-3 3-3 15 0 18" />

                    </svg>


                    <select
                        value={i18n.language}
                        onChange={(e) =>
                            changeLanguage(e.target.value)
                        }
                    >

                        <option value="fr">
                            🇫🇷 Français
                        </option>

                        <option value="en">
                            🇬🇧 English
                        </option>

                    </select>

                </div>


                {/* =====================================
                    MODE SOMBRE
                ===================================== */}

                <button
                    type="button"
                    className="theme-toggle"
                    onClick={toggleDarkMode}
                    title={
                        darkMode
                            ? t("common.lightMode")
                            : t("common.darkMode")
                    }
                    aria-label={
                        darkMode
                            ? t("common.lightMode")
                            : t("common.darkMode")
                    }
                >

                    {darkMode ? (

                        /* SOLEIL */

                        <svg
                            viewBox="0 0 24 24"
                            width="19"
                            height="19"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                        >

                            <circle
                                cx="12"
                                cy="12"
                                r="4"
                            />

                            <line x1="12" y1="2" x2="12" y2="5" />
                            <line x1="12" y1="19" x2="12" y2="22" />
                            <line x1="4.2" y1="4.2" x2="6.3" y2="6.3" />
                            <line x1="17.7" y1="17.7" x2="19.8" y2="19.8" />
                            <line x1="2" y1="12" x2="5" y2="12" />
                            <line x1="19" y1="12" x2="22" y2="12" />
                            <line x1="4.2" y1="19.8" x2="6.3" y2="17.7" />
                            <line x1="17.7" y1="6.3" x2="19.8" y2="4.2" />

                        </svg>

                    ) : (

                        /* LUNE */

                        <svg
                            viewBox="0 0 24 24"
                            width="19"
                            height="19"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                        >

                            <path
                                d="M21 12.8A9 9 0 1 1 11.2 3 A7 7 0 0 0 21 12.8Z"
                            />

                        </svg>

                    )}

                </button>


                {/* =====================================
                    DECONNEXION
                ===================================== */}

                {user && (

                    <button
                        type="button"
                        className="logout-btn"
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

                            <path
                                d="M21 19V5a2 2 0 0 0-2-2h-6"
                            />

                        </svg>

                        {t("navbar.logout")}

                    </button>

                )}

            </div>

        </nav>

    );

}


export default Navbar;

