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


function Recovery() {

    const [requests, setRequests] = useState([]);

    const [loading, setLoading] = useState(true);

    const [message, setMessage] = useState("");


    // ======================================
    // Charger les demandes de récupération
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
                "Impossible de charger vos demandes de récupération."
            );

        } finally {

            setLoading(false);

        }

    };


    // ======================================
    // Chargement initial
    // ======================================

    useEffect(() => {

        loadRequests();

    }, []);


    // ======================================
    // Statut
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


    const getStatusClass = (status) => {

        if (status === "Acceptée") {

            return "status-accepted";

        }

        if (status === "Refusée") {

            return "status-refused";

        }

        return "status-pending";

    };


    return (

        <div className="recovery-container">


            <div className="recovery-card">


                {/* ======================================
                    TITRE
                ====================================== */}

                <h1 className="recovery-title">

                    <FaHandshake />

                    Mes demandes de récupération

                </h1>


                <p className="recovery-description">

                    Consultez ici vos demandes de récupération
                    et leur état d'avancement.

                </p>


                {/* ======================================
                    CHARGEMENT
                ====================================== */}

                {loading && (

                    <div className="recovery-message">

                        Chargement de vos demandes...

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
                            Vous n'avez encore aucune demande
                            de récupération.
                        </p>

                        <p>
                            Effectuez une recherche de document
                            pour commencer une récupération.
                        </p>

                    </div>

                )}


                {/* ======================================
                    LISTE DES DEMANDES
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

                                        Demande #{request.id}

                                    </h2>


                                    <span
                                        className={`recovery-status ${getStatusClass(
                                            request.status
                                        )}`}
                                    >

                                        {getStatusIcon(
                                            request.status
                                        )}

                                        {request.status}

                                    </span>

                                </div>


                                {/* ==================================
                                    INFORMATIONS
                                ================================== */}

                                <div className="recovery-request-info">


                                    <p>

                                        <strong>
                                            Correspondance :
                                        </strong>{" "}

                                        #{request.match_id}

                                    </p>


                                    <p>

                                        <FaCalendarAlt />

                                        <strong>
                                            Date :
                                        </strong>{" "}

                                        {request.recovery_date
                                            ? new Date(
                                                request.recovery_date
                                            ).toLocaleDateString(
                                                "fr-FR"
                                            )
                                            : "Non définie"}

                                    </p>


                                    <p>

                                        <FaClock />

                                        <strong>
                                            Heure :
                                        </strong>{" "}

                                        {request.recovery_time ||
                                         "Non définie"}

                                    </p>


                                    {/* ==================================
                                        POINT DE REMISE
                                    ================================== */}

                                    <p>

                                        <FaMapMarkerAlt />

                                        <strong>
                                            Point de remise :
                                        </strong>{" "}

                                        {request.handover_point_name
                                            || "Non défini"}

                                    </p>


                                    {/* ==================================
                                        ADRESSE DU POINT DE REMISE
                                    ================================== */}

                                    {request.handover_point_address && (

                                        <p>

                                            <FaMapMarkerAlt />

                                            <strong>
                                                Adresse :
                                            </strong>{" "}

                                            {request.handover_point_address}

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
                                            Code de validation
                                        </span>

                                        <strong>
                                            {request.validation_code}
                                        </strong>

                                    </div>

                                )}


                                {/* ==================================
                                    MESSAGE SELON LE STATUT
                                ================================== */}

                                {request.status === "En attente" && (

                                    <div className="recovery-info-message">

                                        <FaHourglassHalf />

                                        <span>

                                            Votre demande est en attente
                                            de validation.

                                        </span>

                                    </div>

                                )}


                                {request.status === "Acceptée" && (

                                    <div className="recovery-success-message">

                                        <FaCheckCircle />

                                        <span>

                                            La remise de votre document
                                            a été confirmée avec succès.

                                        </span>

                                    </div>

                                )}


                                {request.status === "Refusée" && (

                                    <div className="recovery-error-message">

                                        <FaTimesCircle />

                                        <span>

                                            Cette demande de récupération
                                            a été refusée.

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

