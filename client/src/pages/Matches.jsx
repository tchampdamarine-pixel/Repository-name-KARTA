import { useEffect, useState } from "react";

import {
    FaCheckCircle,
    FaFileAlt,
    FaUserCheck
} from "react-icons/fa";

import {
    getAllMatches
} from "../services/matchService";

import "../styles/admin.css";

import { useTranslation } from "react-i18next";


function Matches() {


    const { t } = useTranslation();


    const [matches, setMatches] = useState([]);

    const [loading, setLoading] = useState(true);


    // =====================================
    // CHARGER LES CORRESPONDANCES
    // =====================================

    useEffect(() => {

        loadMatches();

    }, []);


    const loadMatches = async () => {

        try {

            const response =
                await getAllMatches();


            setMatches(
                Array.isArray(response.data)
                    ? response.data
                    : []
            );


        } catch (error) {

            console.log(
                "Erreur chargement correspondances",
                error
            );

        } finally {

            setLoading(false);

        }

    };


    // =====================================
    // CHARGEMENT
    // =====================================

    if (loading) {

        return (

            <div className="admin-dashboard">

                <div className="admin-card">

                    <FaCheckCircle />

                    <h2>

                        {t(
                            "matches.loading"
                        )}

                    </h2>

                </div>

            </div>

        );

    }


    // =====================================
    // AFFICHAGE
    // =====================================

    return (

        <div className="admin-dashboard">


            {/* =====================================
                EN-TÊTE
            ===================================== */}

            <div className="admin-header">

                <h1>

                    <FaCheckCircle />

                    {t("matches.title")}

                </h1>


                <p>

                    {t("matches.description")}

                </p>

            </div>


            {/* =====================================
                LISTE
            ===================================== */}

            <div className="matches-list">


                {matches.length === 0 ? (

                    <div className="admin-card">

                        <FaCheckCircle />

                        <p>

                            {t(
                                "matches.empty"
                            )}

                        </p>

                    </div>

                ) : (

                    matches.map((match) => (

                        <div
                            className="admin-card"
                            key={match.id}
                        >


                            {/* =====================================
                                TYPE DE DOCUMENT
                            ===================================== */}

                            <h2>

                                <FaFileAlt />

                                {match.lost_type}

                            </h2>


                            {/* =====================================
                                DOCUMENT PERDU
                            ===================================== */}

                            <p>

                                <strong>

                                    {t(
                                        "matches.lostDocument"
                                    )} :

                                </strong>

                                {" "}

                                {match.lost_number}

                            </p>


                            {/* =====================================
                                DOCUMENT RETROUVE
                            ===================================== */}

                            <p>

                                <strong>

                                    {t(
                                        "matches.foundDocument"
                                    )} :

                                </strong>

                                {" "}

                                {match.found_number}

                            </p>


                            {/* =====================================
                                PROPRIETAIRE
                            ===================================== */}

                            <p>

                                <FaUserCheck />

                                {" "}

                                <strong>

                                    {t(
                                        "matches.owner"
                                    )} :

                                </strong>

                                {" "}

                                {match.nom}

                                {" "}

                                {match.prenom}

                            </p>


                            {/* =====================================
                                EMAIL
                            ===================================== */}

                            {match.email && (

                                <p>

                                    <strong>

                                        {t(
                                            "matches.email"
                                        )} :

                                    </strong>

                                    {" "}

                                    {match.email}

                                </p>

                            )}

                        </div>

                    ))

                )}

            </div>

        </div>

    );

}


export default Matches;

