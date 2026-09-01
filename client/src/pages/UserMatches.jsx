import { useEffect, useState } from "react";

import {
    FaCheckCircle,
    FaBoxOpen,
    FaCalendarAlt,
    FaArrowRight,
    FaHourglassHalf,
    FaTimesCircle
} from "react-icons/fa";

import {
    Link
} from "react-router-dom";

import {
    getUserMatches
} from "../services/matchService";

import "../styles/dashboard.css";

import { useTranslation } from "react-i18next";


function UserMatches() {

    const { t } = useTranslation();


    const [matches, setMatches] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    // ======================================
    // Charger les correspondances
    // ======================================

    useEffect(() => {

        loadMatches();

    }, []);


    const loadMatches = async () => {

        try {

            setLoading(true);

            setError("");


            const response = await getUserMatches();


            setMatches(

                Array.isArray(response.data)
                    ? response.data
                    : []

            );


        } catch (error) {

            console.log(
                "Erreur chargement correspondances :",
                error
            );


            setError(

                error.response?.data?.message ||

                t("myMatches.loadError")

            );


        } finally {

            setLoading(false);

        }

    };


    // ======================================
    // Affichage du statut
    // ======================================

    const getStatusIcon = (status) => {

        const currentStatus =
            String(status || "").toUpperCase();


        if (currentStatus === "TERMINE") {

            return <FaCheckCircle />;

        }


        if (
            currentStatus === "REFUSE" ||
            currentStatus === "REFUSÉ" ||
            currentStatus === "REFUSÉE"
        ) {

            return <FaTimesCircle />;

        }


        return <FaHourglassHalf />;

    };


    const getStatusText = (status) => {

        const currentStatus =
            String(status || "").toUpperCase();


        if (currentStatus === "TERMINE") {

            return t("myMatches.statusFinished");

        }


        if (
            currentStatus === "REFUSE" ||
            currentStatus === "REFUSÉ" ||
            currentStatus === "REFUSÉE"
        ) {

            return t("myMatches.statusRefused");

        }


        return t("myMatches.statusAvailable");

    };


    // ======================================
    // Chargement
    // ======================================

    if (loading) {

        return (

            <div className="dashboard">

                <div className="card">

                    {t("myMatches.loading")}

                </div>

            </div>

        );

    }


    // ======================================
    // Erreur
    // ======================================

    if (error) {

        return (

            <div className="dashboard">

                <div className="card">

                    <h3>
                        {t("myMatches.error")}
                    </h3>

                    <p>
                        {error}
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

                    <FaCheckCircle />

                    {t("myMatches.title")}

                </h1>


                <p>

                    {t("myMatches.description")}

                </p>

            </div>


            <div className="stats">


                {/* ==================================
                    AUCUNE CORRESPONDANCE
                ================================== */}

                {matches.length === 0 && (

                    <div className="card">

                        <h3>

                            {t("myMatches.emptyTitle")}

                        </h3>


                        <p>

                            {t("myMatches.emptyMessage")}

                        </p>

                    </div>

                )}


                {/* ==================================
                    LISTE DES CORRESPONDANCES
                ================================== */}

                {matches.length > 0 && (

                    matches.map((match) => {


                        const status =
                            String(
                                match.status || ""
                            ).toUpperCase();


                        const isFinished =
                            status === "TERMINE";


                        const isRefused =
                            status === "REFUSE" ||
                            status === "REFUSÉ" ||
                            status === "REFUSÉE";


                        return (

                            <div

                                className="card"

                                key={match.id}

                            >


                                {/* ==========================
                                    TITRE
                                =========================== */}

                                <h3>

                                    <FaCheckCircle />

                                    {" "}

                                    {t("myMatches.matchFound")}

                                </h3>


                                {/* ==========================
                                    STATUT
                                =========================== */}

                                <p>

                                    <strong>

                                        {t("myMatches.status")} :

                                    </strong>

                                    {" "}

                                    {getStatusIcon(match.status)}

                                    {" "}

                                    {getStatusText(match.status)}

                                </p>


                                {/* ==========================
                                    DOCUMENT PERDU
                                =========================== */}

                                <p>

                                    <strong>

                                        {t("myMatches.lostDocument")} :

                                    </strong>

                                    {" "}

                                    {match.lost_type ||
                                        t("myMatches.notProvided")}

                                </p>


                                <p>

                                    <strong>

                                        {t("myMatches.lostNumber")} :

                                    </strong>

                                    {" "}

                                    {match.lost_number || "-"}

                                </p>


                                {/* ==========================
                                    DOCUMENT RETROUVÉ
                                =========================== */}

                                <p>

                                    <FaBoxOpen />

                                    {" "}

                                    <strong>

                                        {t("myMatches.foundDocument")} :

                                    </strong>

                                    {" "}

                                    {match.found_type ||
                                        t("myMatches.notProvided")}

                                </p>


                                <p>

                                    <strong>

                                        {t("myMatches.foundNumber")} :

                                    </strong>

                                    {" "}

                                    {match.found_number || "-"}

                                </p>


                                {/* ==========================
                                    DATE
                                =========================== */}

                                <p>

                                    <FaCalendarAlt />

                                    {" "}

                                    <strong>

                                        {t("myMatches.createdAt")} :

                                    </strong>

                                    {" "}

                                    {match.created_at

                                        ? new Date(
                                            match.created_at
                                        ).toLocaleDateString(
                                            "fr-FR"
                                        )

                                        : t(
                                            "myMatches.notProvided"
                                        )

                                    }

                                </p>


                                {/* ==========================
                                    ACTION
                                =========================== */}

                                {!isFinished &&
                                 !isRefused && (

                                    <Link

                                        to={`/recovery-request/${match.id}`}

                                        className="action-btn"

                                    >

                                        <FaArrowRight />

                                        {" "}

                                        {t(
                                            "myMatches.organizeRecovery"
                                        )}

                                    </Link>

                                )}


                                {/* ==========================
                                    MATCH TERMINÉ
                                =========================== */}

                                {isFinished && (

                                    <div className="recovery-success-message">

                                        <FaCheckCircle />

                                        {" "}

                                        {t(
                                            "myMatches.alreadyRecovered"
                                        )}

                                    </div>

                                )}


                                {/* ==========================
                                    MATCH REFUSÉ
                                =========================== */}

                                {isRefused && (

                                    <div className="recovery-error-message">

                                        <FaTimesCircle />

                                        {" "}

                                        {t(
                                            "myMatches.noLongerAvailable"
                                        )}

                                    </div>

                                )}


                            </div>

                        );

                    })

                )}

            </div>

        </div>

    );

}


export default UserMatches;

