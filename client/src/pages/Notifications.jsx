import { useEffect, useState } from "react";

import {
    FaBell,
    FaCheckCircle,
    FaEnvelopeOpen,
    FaEnvelope
} from "react-icons/fa";

import {
    getNotifications,
    markNotificationAsRead
} from "../services/notificationService";

import "../styles/notifications.css";


function Notifications() {

    const [notifications, setNotifications] = useState([]);

    const [loading, setLoading] = useState(true);


    // ======================================
    // Charger les notifications
    // ======================================

    const loadNotifications = async () => {

        try {

            const response =
                await getNotifications();

            setNotifications(
                Array.isArray(response.data)
                    ? response.data
                    : []
            );

        } catch (error) {

            console.log(
                "Erreur chargement notifications :",
                error
            );

        } finally {

            setLoading(false);

        }

    };


    // ======================================
    // Chargement initial + actualisation
    // ======================================

    useEffect(() => {

        // Première récupération
        loadNotifications();


        // Actualisation automatique toutes les 10 secondes
        const interval = setInterval(() => {

            loadNotifications();

        }, 10000);


        // Nettoyage
        return () => {

            clearInterval(interval);

        };

    }, []);


    // ======================================
    // Nombre de notifications non lues
    // ======================================

    const unreadCount =
        notifications.filter(
            (notification) =>
                Number(notification.is_read) === 0
        ).length;


    // ======================================
    // Marquer comme lu
    // ======================================

    const handleRead = async (id) => {

        try {

            await markNotificationAsRead(id);


            // Mise à jour immédiate de l'écran
            setNotifications(
                previousNotifications =>
                    previousNotifications.map(
                        notification =>
                            notification.id === id
                                ? {
                                    ...notification,
                                    is_read: 1
                                }
                                : notification
                    )
            );


        } catch (error) {

            console.log(
                "Erreur modification notification :",
                error
            );

        }

    };


    // ======================================
    // Chargement initial
    // ======================================

    if (loading) {

        return (

            <div className="dashboard">

                <div className="card">

                    <FaBell />

                    <p>
                        Chargement des notifications...
                    </p>

                </div>

            </div>

        );

    }


    // ======================================
    // Affichage
    // ======================================

    return (

        <div className="dashboard">


            <div className="dashboard-header">

                <h1>

                    <FaBell />

                    Notifications

                </h1>


                <p>

                    Consultez les informations importantes
                    concernant vos documents officiels.

                </p>


                {/* ==================================
                    COMPTEUR
                ================================== */}

                <div className="notification-counter">

                    <FaBell />

                    <strong>

                        {unreadCount}

                    </strong>

                    <span>

                        notification
                        {unreadCount > 1 ? "s" : ""} non lue
                        {unreadCount > 1 ? "s" : ""}

                    </span>

                </div>

            </div>


            {/* ======================================
                AUCUNE NOTIFICATION
            ====================================== */}

            {notifications.length === 0 ? (

                <div className="card">

                    <h3>

                        <FaBell />

                        Aucune notification

                    </h3>


                    <p>

                        Vous n'avez aucune notification
                        pour le moment.

                    </p>

                </div>

            ) : (

                <div className="stats">

                    {notifications.map(
                        (notification) => {

                            const unread =
                                Number(
                                    notification.is_read
                                ) === 0;


                            return (

                                <div
                                    className={
                                        unread
                                            ? "card notification-unread"
                                            : "card notification-read"
                                    }
                                    key={notification.id}
                                >

                                    {/* ==================================
                                        EN-TÊTE
                                    ================================== */}

                                    <h3>

                                        {unread
                                            ?
                                            <FaEnvelope />
                                            :
                                            <FaEnvelopeOpen />
                                        }

                                        {" "}

                                        Notification


                                        {unread && (

                                            <span className="notification-badge">

                                                Nouvelle

                                            </span>

                                        )}

                                    </h3>


                                    {/* ==================================
                                        MESSAGE
                                    ================================== */}

                                    <p>

                                        {notification.message}

                                    </p>


                                    {/* ==================================
                                        DATE
                                    ================================== */}

                                    {notification.created_at && (

                                        <small>

                                            {new Date(
                                                notification.created_at
                                            ).toLocaleString(
                                                "fr-FR"
                                            )}

                                        </small>

                                    )}


                                    {/* ==================================
                                        ACTION
                                    ================================== */}

                                    {unread && (

                                        <button
                                            onClick={() =>
                                                handleRead(
                                                    notification.id
                                                )
                                            }
                                        >

                                            <FaCheckCircle />

                                            {" "}

                                            Marquer comme lu

                                        </button>

                                    )}


                                    {!unread && (

                                        <div className="notification-read-label">

                                            <FaCheckCircle />

                                            {" "}

                                            Déjà lue

                                        </div>

                                    )}

                                </div>

                            );

                        }
                    )}

                </div>

            )}

        </div>

    );

}


export default Notifications;

