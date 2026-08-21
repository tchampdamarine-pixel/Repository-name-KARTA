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

import api from "../services/api";

import "../styles/dashboard.css";


function Dashboard() {

    const [user, setUser] = useState(null);

    const [stats, setStats] = useState([
        {
            icon: <FaFileAlt />,
            title: "Documents perdus",
            value: 0,
            link: "/lost-document"
        },
        {
            icon: <FaBoxOpen />,
            title: "Documents retrouvés",
            value: 0,
            link: "/found-document"
        },
        {
            icon: <FaSearch />,
            title: "Correspondances",
            value: 0,
            link: "/matches"
        },
        {
            icon: <FaBell />,
            title: "Notifications",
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
                    icon: <FaFileAlt />,
                    title: "Documents perdus",
                    value: Number(data.lostDocuments) || 0,
                    link: "/lost-document"
                },
                {
                    icon: <FaBoxOpen />,
                    title: "Documents retrouvés",
                    value: Number(data.foundDocuments) || 0,
                    link: "/found-document"
                },
                {
                    icon: <FaSearch />,
                    title: "Correspondances",
                    value: Number(data.matches) || 0,
                    link: "/matches"
                },
                {
                    icon: <FaBell />,
                    title: "Notifications",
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

                    Bienvenue{" "}

                    {user?.prenom || "Utilisateur"} 👋

                </h1>


                <p>

                    Retrouvez facilement vos documents
                    officiels grâce à KARTA.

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

                                {item.icon}

                                {" "}

                                {item.title}

                            </h3>


                            <h1>

                                {loading
                                    ? "..."
                                    : item.value
                                }

                            </h1>


                            <p>

                                Consulter

                            </p>

                        </Link>

                    ))
                }

            </div>


            <div className="recent">

                <h2>

                    Actions rapides

                </h2>


                <div className="actions">

                    <Link
                        to="/lost-document"
                        className="action-btn"
                    >

                        <FaPlusCircle />

                        Déclarer une perte

                    </Link>


                    <Link
                        to="/found-document"
                        className="action-btn"
                    >

                        <FaBoxOpen />

                        Déclarer une trouvaille

                    </Link>


                    <Link
                        to="/search-document"
                        className="action-btn"
                    >

                        <FaSearch />

                        Rechercher

                    </Link>

                </div>

            </div>


        </div>

    );

}


export default Dashboard;

