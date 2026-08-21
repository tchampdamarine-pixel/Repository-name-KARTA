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


function UserMatches() {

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

                "Impossible de charger vos correspondances."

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


        if (currentStatus === "REFUSE" ||
            currentStatus === "REFUSÉ" ||
            currentStatus === "REFUSÉE") {

            return <FaTimesCircle />;

        }


        return <FaHourglassHalf />;

    };


    const getStatusText = (status) => {

        const currentStatus =
            String(status || "").toUpperCase();


        if (currentStatus === "TERMINE") {

            return "Récupération terminée";

        }


        if (currentStatus === "REFUSE" ||
            currentStatus === "REFUSÉ" ||
            currentStatus === "REFUSÉE") {

            return "Correspondance refusée";

        }


        return "Correspondance disponible";

    };


    // ======================================
    // Chargement
    // ======================================

    if (loading) {

        return (

            <div className="dashboard">

                <div className="card">

                    Chargement des correspondances...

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
                        Erreur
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

                    Mes correspondances

                </h1>


                <p>

                    Retrouvez les documents retrouvés
                    correspondant à vos déclarations.

                </p>

            </div>


            <div className="stats">


                {/* ==================================
                    AUCUNE CORRESPONDANCE
                ================================== */}

                {matches.length === 0 && (

                    <div className="card">

                        <h3>

                            Aucune correspondance

                        </h3>


                        <p>

                            Aucun document retrouvé
                            ne correspond actuellement
                            à vos documents perdus.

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

                                    Correspondance trouvée

                                </h3>


                                {/* ==========================
                                    STATUT
                                =========================== */}

                                <p>

                                    <strong>

                                        Statut :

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

                                        Document perdu :

                                    </strong>

                                    {" "}

                                    {match.lost_type ||
                                        "Non renseigné"}

                                </p>


                                <p>

                                    <strong>

                                        Numéro perdu :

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

                                        Document retrouvé :

                                    </strong>

                                    {" "}

                                    {match.found_type ||
                                        "Non renseigné"}

                                </p>


                                <p>

                                    <strong>

                                        Numéro retrouvé :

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

                                        Créée le :

                                    </strong>

                                    {" "}

                                    {match.created_at

                                        ? new Date(
                                            match.created_at
                                        ).toLocaleDateString(
                                            "fr-FR"
                                        )

                                        : "Non renseignée"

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

                                        Organiser la récupération

                                    </Link>

                                )}


                                {/* ==========================
                                    MATCH TERMINÉ
                                =========================== */}

                                {isFinished && (

                                    <div className="recovery-success-message">

                                        <FaCheckCircle />

                                        {" "}

                                        Ce document a déjà été
                                        récupéré avec succès.

                                    </div>

                                )}


                                {/* ==========================
                                    MATCH REFUSÉ
                                =========================== */}

                                {isRefused && (

                                    <div className="recovery-error-message">

                                        <FaTimesCircle />

                                        {" "}

                                        Cette correspondance
                                        n'est plus disponible.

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

