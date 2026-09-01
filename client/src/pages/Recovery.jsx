import { useEffect, useState } from "react";

import {
    FaHandshake,
    FaCalendarAlt,
    FaClock,
    FaMapMarkerAlt,
    FaCheckCircle,
    FaHourglassHalf,
    FaTimesCircle,
    FaKey
} from "react-icons/fa";

import "../styles/recovery.css";

import API from "../services/api";

import { useTranslation } from "react-i18next";


function Recovery() {


    const { t, i18n } = useTranslation();


    const [requests, setRequests] = useState([]);

    const [loading, setLoading] = useState(true);

    const [message, setMessage] = useState("");


    // ======================================
    // LANGUE ACTUELLE
    // ======================================

    const currentLanguage =
        i18n.language?.startsWith("en")
            ? "en-US"
            : "fr-FR";


    // ======================================
    // CHARGER LES DEMANDES
    // ======================================

    const loadRequests = async () => {

        try {

            setLoading(true);

            setMessage("");


            const response = await API.get(
                "/recovery"
            );


            setRequests(
                Array.isArray(response.data)
                    ? response.data
                    : []
            );


        } catch (error) {

            console.log(
                "Erreur récupération demandes :",
                error
            );


            setMessage(
                error.response?.data?.message ||
                t("recovery.loadError")
            );


        } finally {

            setLoading(false);

        }

    };


    // ======================================
    // CHARGEMENT INITIAL
    // ======================================

    useEffect(() => {

        loadRequests();

    }, []);


    // ======================================
    // STATUT
    // ======================================

    const getStatusIcon = (status) => {

        if (status === "Acceptée") {

            return <FaCheckCircle />;

        }


        if (status === "Refusée") {

            return <FaTimesCircle />;

        }


        return <FaHourglassHalf />;

    };


    // ======================================
    // CLASSE DU STATUT
    // ======================================

    const getStatusClass = (status) => {

        if (status === "Acceptée") {

            return "status-accepted";

        }


        if (status === "Refusée") {

            return "status-refused";

        }


        return "status-pending";

    };


    // ======================================
    // TRADUCTION DU STATUT
    // ======================================

    const getStatusText = (status) => {

        if (status === "Acceptée") {

            return t("recovery.status.accepted");

        }


        if (status === "Refusée") {

            return t("recovery.status.refused");

        }


        if (status === "En attente") {

            return t("recovery.status.pending");

        }


        return status;

    };


    // ======================================
    // AFFICHAGE
    // ======================================

    return (

        <div className="recovery-container">


            <div className="recovery-card">


                {/* ======================================
                    TITRE
                ====================================== */}

                <h1 className="recovery-title">

                    <FaHandshake />

                    {t("recovery.title")}

                </h1>


                <p className="recovery-description">

                    {t("recovery.description")}

                </p>


                {/* ======================================
                    CHARGEMENT
                ====================================== */}

                {loading && (

                    <div className="recovery-message">

                        {t("recovery.loading")}

                    </div>

                )}


                {/* ======================================
                    ERREUR
                ====================================== */}

                {!loading && message && (

                    <div className="recovery-message">

                        {message}

                    </div>

                )}


                {/* ======================================
                    AUCUNE DEMANDE
                ====================================== */}

                {!loading &&
                 !message &&
                 requests.length === 0 && (

                    <div className="recovery-message">

                        <p>

                            {t("recovery.empty.title")}

                        </p>


                        <p>

                            {t("recovery.empty.description")}

                        </p>

                    </div>

                )}


                {/* ======================================
                    LISTE
                ====================================== */}

                {!loading &&
                 requests.length > 0 && (

                    <div className="recovery-list">


                        {requests.map((request) => (

                            <div
                                className="recovery-request-card"
                                key={request.id}
                            >


                                {/* ==================================
                                    EN-TÊTE
                                ================================== */}

                                <div className="recovery-request-header">

                                    <h2>

                                        <FaHandshake />

                                        {t(
                                            "recovery.request"
                                        )}

                                        {" #"}

                                        {request.id}

                                    </h2>


                                    <span
                                        className={`recovery-status ${getStatusClass(
                                            request.status
                                        )}`}
                                    >

                                        {getStatusIcon(
                                            request.status
                                        )}

                                        {getStatusText(
                                            request.status
                                        )}

                                    </span>

                                </div>


                                {/* ==================================
                                    INFORMATIONS
                                ================================== */}

                                <div className="recovery-request-info">


                                    <p>

                                        <strong>

                                            {t(
                                                "recovery.match"
                                            )} :

                                        </strong>

                                        {" #"}

                                        {request.match_id}

                                    </p>


                                    <p>

                                        <FaCalendarAlt />

                                        <strong>

                                            {t(
                                                "recovery.date"
                                            )} :

                                        </strong>

                                        {" "}

                                        {request.recovery_date

                                            ? new Date(
                                                request.recovery_date
                                            ).toLocaleDateString(
                                                currentLanguage
                                            )

                                            : t(
                                                "recovery.notDefined"
                                            )}

                                    </p>


                                    <p>

                                        <FaClock />

                                        <strong>

                                            {t(
                                                "recovery.time"
                                            )} :

                                        </strong>

                                        {" "}

                                        {request.recovery_time ||

                                         t(
                                            "recovery.notDefined"
                                         )}

                                    </p>


                                    {/* ==================================
                                        POINT DE REMISE
                                    ================================== */}

                                    <p>

                                        <FaMapMarkerAlt />

                                        <strong>

                                            {t(
                                                "recovery.handoverPoint"
                                            )} :

                                        </strong>

                                        {" "}

                                        {request.handover_point_name ||

                                         t(
                                            "recovery.notDefined"
                                         )}

                                    </p>


                                    {/* ==================================
                                        ADRESSE
                                    ================================== */}

                                    {request.handover_point_address && (

                                        <p>

                                            <FaMapMarkerAlt />

                                            <strong>

                                                {t(
                                                    "recovery.address"
                                                )} :

                                            </strong>

                                            {" "}

                                            {
                                                request.handover_point_address
                                            }

                                        </p>

                                    )}

                                </div>


                                {/* ==================================
                                    CODE DE VALIDATION
                                ================================== */}

                                {request.validation_code && (

                                    <div className="validation-code">

                                        <FaKey />

                                        <span>

                                            {t(
                                                "recovery.validationCode"
                                            )}

                                        </span>


                                        <strong>

                                            {
                                                request.validation_code
                                            }

                                        </strong>

                                    </div>

                                )}


                                {/* ==================================
                                    MESSAGE EN ATTENTE
                                ================================== */}

                                {request.status === "En attente" && (

                                    <div className="recovery-info-message">

                                        <FaHourglassHalf />

                                        <span>

                                            {t(
                                                "recovery.messages.pending"
                                            )}

                                        </span>

                                    </div>

                                )}


                                {/* ==================================
                                    MESSAGE ACCEPTÉ
                                ================================== */}

                                {request.status === "Acceptée" && (

                                    <div className="recovery-success-message">

                                        <FaCheckCircle />

                                        <span>

                                            {t(
                                                "recovery.messages.accepted"
                                            )}

                                        </span>

                                    </div>

                                )}


                                {/* ==================================
                                    MESSAGE REFUSÉ
                                ================================== */}

                                {request.status === "Refusée" && (

                                    <div className="recovery-error-message">

                                        <FaTimesCircle />

                                        <span>

                                            {t(
                                                "recovery.messages.refused"
                                            )}

                                        </span>

                                    </div>

                                )}

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>

    );

}


export default Recovery;

