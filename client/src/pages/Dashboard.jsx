import { useEffect, useState } from "react";

import {
    FaFileAlt,
    FaBoxOpen,
    FaSearch,
    FaBell,
    FaPlusCircle
} from "react-icons/fa";

import {
    Link
} from "react-router-dom";

import { useTranslation } from "react-i18next";

import api from "../services/api";

import "../styles/dashboard.css";


function Dashboard() {

    const { t } = useTranslation();

    const [user, setUser] = useState(null);

    const [stats, setStats] = useState([
        {
            icon: <FaFileAlt />,
            title: "dashboard.lostDocuments",
            value: 0,
            link: "/lost-document"
        },
        {
            icon: <FaBoxOpen />,
            title: "dashboard.foundDocuments",
            value: 0,
            link: "/found-document"
        },
        {
            icon: <FaSearch />,
            title: "dashboard.matches",
            value: 0,
            link: "/matches"
        },
        {
            icon: null,
            title: "dashboard.notifications",
            value: 0,
            link: "/notifications"
        }
    ]);

    const [loading, setLoading] = useState(true);


    // ======================================
    // Charger l'utilisateur + dashboard
    // ======================================

    useEffect(() => {

        const storedUser = localStorage.getItem("user");

        if (storedUser) {

            setUser(
                JSON.parse(storedUser)
            );

        }

        // Première récupération
        loadDashboard();


        // ======================================
        // Actualisation automatique
        // ======================================

        const interval = setInterval(() => {

            loadDashboard();

        }, 10000);


        // Nettoyage du timer
        return () => {

            clearInterval(interval);

        };

    }, []);


    // ======================================
    // Récupérer les statistiques
    // ======================================

    const loadDashboard = async () => {

        try {

            const response =
                await api.get("/dashboard");

            const data =
                response.data;


            console.log(
                "DASHBOARD UTILISATEUR :",
                data
            );


            setStats([
                {
                    title: "dashboard.lostDocuments",
                    value: Number(data.lostDocuments) || 0,
                    link: "/lost-document"
                },
                {
                    title: "dashboard.foundDocuments",
                    value: Number(data.foundDocuments) || 0,
                    link: "/found-document"
                },
                {
                    
                    title: "dashboard.matches",
                    value: Number(data.matches) || 0,
                    link: "/matches"
                },
                {
                    title: "dashboard.notifications",
                    value: Number(data.notifications) || 0,
                    link: "/notifications"
                }
            ]);


        } catch (error) {

            console.error(
                "Erreur chargement dashboard utilisateur :",
                error
            );

        } finally {

            setLoading(false);

        }

    };


    return (

        <div className="dashboard">


            <div className="dashboard-header">

                <h1>

                    {t("dashboard.welcome")}{" "}

                    {user?.prenom || t("dashboard.defaultUser")}

                </h1>


                <p>

                    {t("dashboard.description")}

                </p>

            </div>


            <div className="stats">

                {
                    stats.map((item, index) => (

                        <Link
                            to={item.link}
                            className="card"
                            key={index}
                        >

                            <h3>

                               {item.title !== "dashboard.notifications" && item.icon}

                        {" "}

                          {t(item.title)}
                            </h3>


                            <h1>

                                {loading
                                    ? "..."
                                    : item.value
                                }

                            </h1>


                            <p>

                                {t("dashboard.consult")}

                            </p>

                        </Link>

                    ))
                }

            </div>


            <div className="recent">

                <h2>

                    {t("dashboard.quickActions")}

                </h2>


                <div className="actions">

                    <Link
                        to="/lost-document"
                        className="action-btn"
                    >

                        <FaPlusCircle />

                        {t("dashboard.declareLoss")}

                    </Link>


                    <Link
                        to="/found-document"
                        className="action-btn"
                    >

                        <FaBoxOpen />

                        {t("dashboard.declareFound")}

                    </Link>


                    <Link
                        to="/search-document"
                        className="action-btn"
                    >

                        <FaSearch />

                        {t("dashboard.search")}

                    </Link>

                </div>

            </div>


        </div>

    );

}


export default Dashboard;
