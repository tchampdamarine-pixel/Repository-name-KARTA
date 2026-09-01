import { useEffect, useState } from "react";

import {
    FaBell,
    FaCheckCircle,
    FaEnvelopeOpen,
    FaEnvelope
} from "react-icons/fa";

import { useTranslation } from "react-i18next";

import {
    getNotifications,
    markNotificationAsRead
} from "../services/notificationService";

import "../styles/notifications.css";


function Notifications() {

    const { t, i18n } = useTranslation();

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

        loadNotifications();

        const interval = setInterval(() => {

            loadNotifications();

        }, 10000);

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
    // CHARGEMENT
    // ======================================

    if (loading) {

        return (

            <div className="notifications-page">

                <div className="notifications-header">

                    <h1>

                        <FaBell />

                        {t("notifications.title")}

                    </h1>

                    <p>

                        {t("notifications.loading")}

                    </p>

                </div>

            </div>

        );

    }


    // ======================================
    // AFFICHAGE
    // ======================================

    return (

        <div className="notifications-page">


            {/* ==================================
                EN-TÊTE
            ================================== */}

            <div className="notifications-header">

                <h1>

                    <FaBell />

                    {t("notifications.title")}

                </h1>


                <p>

                    {t("notifications.description")}

                </p>


                {/* ==================================
                    COMPTEUR
                ================================== */}

                <div className="notification-counter">

                    <strong>

                        {unreadCount}

                    </strong>

                    <span>

                        {unreadCount === 1
                            ? t("notifications.unreadOne")
                            : t("notifications.unreadMany")
                        }

                    </span>

                </div>

            </div>


            {/* ======================================
                AUCUNE NOTIFICATION
            ====================================== */}

            {notifications.length === 0 ? (

                <div className="no-notifications">

                    <FaBell />

                    <h3>

                        {t("notifications.emptyTitle")}

                    </h3>

                    <p>

                        {t("notifications.emptyMessage")}

                    </p>

                </div>

            ) : (

                <div className="notifications-list">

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
                                            ? "notification-card unread"
                                            : "notification-card"
                                    }
                                    key={notification.id}
                                >


                                    {/* ==================================
                                        TITRE
                                    ================================== */}

                                    <h3>

                                        {unread
                                            ?
                                            <FaEnvelope />
                                            :
                                            <FaEnvelopeOpen />
                                        }

                                        <span>

                                            {t("notifications.notification")}

                                        </span>


                                        {unread && (

                                            <span className="notification-badge">

                                                {t("notifications.new")}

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
                                                i18n.language === "en"
                                                    ? "en-US"
                                                    : "fr-FR"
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

                                            {t("notifications.markAsRead")}

                                        </button>

                                    )}


                                    {!unread && (

                                        <div className="notification-read-label">

                                            <FaCheckCircle />

                                            {" "}

                                            {t("notifications.alreadyRead")}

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