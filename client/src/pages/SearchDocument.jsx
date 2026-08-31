import { useState, useEffect } from "react";

import {
    FaSearch,
    FaFileAlt,
    FaMapMarkerAlt,
    FaCalendarAlt,
    FaClock,
    FaCheckCircle
} from "react-icons/fa";

import { searchDocument } from "../services/searchService";
import { createRecoveryRequest } from "../services/recoveryService";

import api from "../services/api";

import "../styles/search.css";


function SearchDocument() {

    // =====================================
    // RECHERCHE
    // =====================================

    const [formData, setFormData] = useState({

        number: "",
        type: ""

    });


    const [result, setResult] = useState(null);

    const [message, setMessage] = useState("");


    // =====================================
    // RECUPERATION
    // =====================================

    const [showRecovery, setShowRecovery] = useState(false);

    const [recoveryData, setRecoveryData] = useState({

        recovery_date: "",
        recovery_time: "",
        handover_point_id: ""

    });


    const [handoverPoints, setHandoverPoints] = useState([]);

    const [recoveryMessage, setRecoveryMessage] = useState("");

    const [loadingPoints, setLoadingPoints] = useState(false);


    // =====================================
    // CHARGER LES POINTS DE REMISE
    // =====================================

    useEffect(() => {

        if (!showRecovery) {
            return;
        }


        const loadHandoverPoints = async () => {

            try {

                setLoadingPoints(true);

                const response = await api.get(
                    "/handover-points"
                );

                setHandoverPoints(
                    response.data
                );

            } catch (error) {

                console.log(
                    "Erreur chargement points de remise :",
                    error
                );

                setRecoveryMessage(
                    "Impossible de charger les points de remise."
                );

            } finally {

                setLoadingPoints(false);

            }

        };


        loadHandoverPoints();

    }, [showRecovery]);


    // =====================================
    // MODIFIER LA RECHERCHE
    // =====================================

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };


    // =====================================
    // EFFACER UN CHAMP DE RECHERCHE
    // =====================================

    const clearField = (fieldName) => {

        setFormData((previousData) => ({

            ...previousData,

            [fieldName]: ""

        }));

    };


    // =====================================
    // MODIFIER LA RECUPERATION
    // =====================================

    const handleRecoveryChange = (e) => {

        setRecoveryData({

            ...recoveryData,

            [e.target.name]: e.target.value

        });

    };


    // =====================================
    // EFFACER UN CHAMP DE RECUPERATION
    // =====================================

    const clearRecoveryField = (fieldName) => {

        setRecoveryData((previousData) => ({

            ...previousData,

            [fieldName]: ""

        }));

    };


    // =====================================
    // RECHERCHER
    // =====================================

    const handleSearch = async (e) => {

        e.preventDefault();

        setResult(null);

        setMessage("");

        setShowRecovery(false);

        setRecoveryMessage("");


        try {

            const response =
                await searchDocument(formData);


            if (response.data.found) {

                setResult(
                    response.data.document
                );

            } else {

                setMessage(
                    "Aucun document correspondant trouvé."
                );

            }

        } catch (error) {

            console.log(
                "Erreur recherche document :",
                error
            );

            setMessage(
                "Erreur lors de la recherche."
            );

        }

    };


    // =====================================
    // DEMANDE DE RECUPERATION
    // =====================================

    const handleRecoverySubmit = async (e) => {

        e.preventDefault();

        setRecoveryMessage("");


        if (!result?.match_id) {

            setRecoveryMessage(
                "Aucune correspondance valide n'a été trouvée pour ce document."
            );

            return;

        }


        try {

            const response =
                await createRecoveryRequest({

                    match_id: result.match_id,

                    recovery_date:
                        recoveryData.recovery_date,

                    recovery_time:
                        recoveryData.recovery_time,

                    handover_point_id:
                        recoveryData.handover_point_id

                });


            setRecoveryMessage(

                `✅ ${response.data.message}. Votre code de validation est : ${response.data.validation_code}`

            );


            setRecoveryData({

                recovery_date: "",
                recovery_time: "",
                handover_point_id: ""

            });


        } catch (error) {

            console.log(
                "Erreur demande récupération :",
                error
            );


            setRecoveryMessage(

                error.response?.data?.message ||

                "Erreur lors de la création de la demande."

            );

        }

    };


    // =====================================
    // AFFICHAGE
    // =====================================

    return (

        <div className="search-container">


            {/* =====================================
                HEADER
            ===================================== */}

            <div className="search-header">

                <h1>

                    <FaSearch />

                    Rechercher un document

                </h1>


                <p>

                    Recherchez votre document grâce
                    au numéro inscrit dessus.

                </p>

            </div>


            {/* =====================================
                FORMULAIRE RECHERCHE
            ===================================== */}

            <form
                className="search-form"
                onSubmit={handleSearch}
            >


                {/* TYPE */}

                <label>

                    Type de document

                </label>


                <div className="input-with-clear">

                    <select

                        name="type"

                        value={formData.type}

                        onChange={handleChange}

                    >

                        <option value="">

                            Tous les types

                        </option>


                        <option value="Carte Nationale d'Identité">

                            Carte Nationale d'Identité

                        </option>


                        <option value="Passeport">

                            Passeport

                        </option>


                        <option value="Permis de conduire">

                            Permis de conduire

                        </option>


                        <option value="Carte d'étudiant">

                            Carte d'étudiant

                        </option>

                    </select>


                    {formData.type && (

                        <button

                            type="button"

                            className="clear-field-btn"

                            onClick={() =>
                                clearField("type")
                            }

                            aria-label="Effacer le type"

                        >

                            ×

                        </button>

                    )}

                </div>


                {/* NUMERO */}

                <label>

                    Numéro du document

                </label>


                <div className="input-with-clear">

                    <input

                        type="text"

                        name="number"

                        value={formData.number}

                        onChange={handleChange}

                        placeholder="Entrer le numéro du document"

                        required

                    />


                    {formData.number && (

                        <button

                            type="button"

                            className="clear-field-btn"

                            onClick={() =>
                                clearField("number")
                            }

                            aria-label="Effacer le numéro"

                        >

                            ×

                        </button>

                    )}

                </div>


                {/* BOUTON RECHERCHE */}

                <button type="submit">

                    <FaSearch />

                    Rechercher

                </button>

            </form>


            {/* =====================================
                MESSAGE
            ===================================== */}

            {message && (

                <p className="message">

                    {message}

                </p>

            )}


            {/* =====================================
                RESULTAT
            ===================================== */}

            {result && (

                <div className="result-card">


                    <h2>

                        <FaFileAlt />

                        Document retrouvé

                    </h2>


                    <p>

                        <strong>Type :</strong>{" "}

                        {result.document_type}

                    </p>


                    <p>

                        <strong>Numéro :</strong>{" "}

                        {result.document_number}

                    </p>


                    <p>

                        <FaMapMarkerAlt />

                        <strong>Lieu :</strong>{" "}

                        {result.place_found}

                    </p>


                    <p>

                        Une correspondance existe.
                        Vous pouvez maintenant effectuer
                        une demande de récupération.

                    </p>


                    {/* =====================================
                        WHATSAPP
                    ===================================== */}

                    {result.telephone && (

                        <a

                            href={`https://wa.me/${result.telephone.replace(
                                /^0/,
                                "237"
                            )}?text=${encodeURIComponent(
                                `Bonjour, je vous contacte via KARTA concernant le document ${result.document_number} que vous avez retrouvé.`
                            )}`}

                            target="_blank"

                            rel="noopener noreferrer"

                            className="contact-button whatsapp-button"

                        >

                            Contacter via WhatsApp

                        </a>

                    )}


                    {/* =====================================
                        SMS
                    ===================================== */}

                    {result.telephone && (

                        <a

                            href={`sms:${result.telephone}?body=${encodeURIComponent(
                                `Bonjour, je vous contacte via KARTA concernant le document ${result.document_number} que vous avez retrouvé.`
                            )}`}

                            className="contact-button sms-button"

                        >

                            Envoyer un SMS

                        </a>

                    )}


                    {/* =====================================
                        DEMANDE RECUPERATION
                    ===================================== */}

                    <button

                        type="button"

                        className="recovery-button"

                        onClick={() =>
                            setShowRecovery(!showRecovery)
                        }

                    >

                        <FaCheckCircle />

                        Demander la récupération

                    </button>


                    {/* =====================================
                        FORMULAIRE RECUPERATION
                    ===================================== */}

                    {showRecovery && (

                        <form

                            className="recovery-form"

                            onSubmit={
                                handleRecoverySubmit
                            }

                        >


                            <h3>

                                Demande de récupération

                            </h3>


                            {/* DATE */}

                            <label>

                                <FaCalendarAlt />

                                Date souhaitée

                            </label>


                            <div className="input-with-clear">

                                <input

                                    type="date"

                                    name="recovery_date"

                                    value={
                                        recoveryData.recovery_date
                                    }

                                    onChange={
                                        handleRecoveryChange
                                    }

                                    required

                                />


                                {recoveryData.recovery_date && (

                                    <button

                                        type="button"

                                        className="clear-field-btn"

                                        onClick={() =>
                                            clearRecoveryField(
                                                "recovery_date"
                                            )
                                        }

                                        aria-label="Effacer la date"

                                    >

                                        ×

                                    </button>

                                )}

                            </div>


                            {/* HEURE */}

                            <label>

                                <FaClock />

                                Heure souhaitée

                            </label>


                            <div className="input-with-clear">

                                <input

                                    type="time"

                                    name="recovery_time"

                                    value={
                                        recoveryData.recovery_time
                                    }

                                    onChange={
                                        handleRecoveryChange
                                    }

                                    required

                                />


                                {recoveryData.recovery_time && (

                                    <button

                                        type="button"

                                        className="clear-field-btn"

                                        onClick={() =>
                                            clearRecoveryField(
                                                "recovery_time"
                                            )
                                        }

                                        aria-label="Effacer l'heure"

                                    >

                                        ×

                                    </button>

                                )}

                            </div>


                            {/* POINT DE REMISE */}

                            <label>

                                <FaMapMarkerAlt />

                                Point de remise

                            </label>


                            <div className="input-with-clear">

                                <select

                                    name="handover_point_id"

                                    value={
                                        recoveryData.handover_point_id
                                    }

                                    onChange={
                                        handleRecoveryChange
                                    }

                                    required

                                >

                                    <option value="">

                                        Choisir un point

                                    </option>


                                    {loadingPoints ? (

                                        <option>

                                            Chargement...

                                        </option>

                                    ) : (

                                        handoverPoints.map(
                                            (point) => (

                                                <option

                                                    key={point.id}

                                                    value={point.id}

                                                >

                                                    {point.name}

                                                    {" - "}

                                                    {point.address}

                                                </option>

                                            )
                                        )

                                    )}

                                </select>


                                {recoveryData.handover_point_id && (

                                    <button

                                        type="button"

                                        className="clear-field-btn"

                                        onClick={() =>
                                            clearRecoveryField(
                                                "handover_point_id"
                                            )
                                        }

                                        aria-label="Effacer le point de remise"

                                    >

                                        ×

                                    </button>

                                )}

                            </div>


                            {/* ENVOYER */}

                            <button
                                type="submit"
                            >

                                <FaCheckCircle />

                                Envoyer la demande

                            </button>


                            {recoveryMessage && (

                                <p className="recovery-message">

                                    {recoveryMessage}

                                </p>

                            )}

                        </form>

                    )}

                </div>

            )}

        </div>

    );

}


export default SearchDocument;
