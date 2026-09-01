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

import { useTranslation } from "react-i18next";


function SearchDocument() {

    const { t } = useTranslation();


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
                    t("search.errorHandoverPoints")
                );

            } finally {

                setLoadingPoints(false);

            }

        };


        loadHandoverPoints();

    }, [showRecovery, t]);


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
                    t("search.notFound")
                );

            }

        } catch (error) {

            console.log(
                "Erreur recherche document :",
                error
            );

            setMessage(
                t("search.searchError")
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
                t("search.invalidMatch")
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

                `✅ ${response.data.message}. ${t(
                    "search.validationCode"
                )} : ${response.data.validation_code}`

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

                t("search.recoveryError")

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

                    {t("search.title")}

                </h1>


                <p>

                    {t("search.description")}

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

                    {t("search.documentType")}

                </label>


                <div className="input-with-clear">

                    <select

                        name="type"

                        value={formData.type}

                        onChange={handleChange}

                    >

                        <option value="">

                            {t("search.allTypes")}

                        </option>


                        <option value="Carte Nationale d'Identité">

                            {t("lostDocument.types.cni")}

                        </option>


                        <option value="Passeport">

                            {t("lostDocument.types.passport")}

                        </option>


                        <option value="Permis de conduire">

                            {t("lostDocument.types.driverLicense")}

                        </option>


                        <option value="Carte d'étudiant">

                            {t("lostDocument.types.studentCard")}

                        </option>

                    </select>


                    {formData.type && (

                        <button

                            type="button"

                            className="clear-field-btn"

                            onClick={() =>
                                clearField("type")
                            }

                            aria-label={t(
                                "search.clearType"
                            )}

                        >

                            ×

                        </button>

                    )}

                </div>


                {/* NUMERO */}

                <label>

                    {t("search.documentNumber")}

                </label>


                <div className="input-with-clear">

                    <input

                        type="text"

                        name="number"

                        value={formData.number}

                        onChange={handleChange}

                        placeholder={t(
                            "search.documentNumberPlaceholder"
                        )}

                        required

                    />


                    {formData.number && (

                        <button

                            type="button"

                            className="clear-field-btn"

                            onClick={() =>
                                clearField("number")
                            }

                            aria-label={t(
                                "search.clearNumber"
                            )}

                        >

                            ×

                        </button>

                    )}

                </div>


                {/* BOUTON RECHERCHE */}

                <button type="submit">

                    <FaSearch />

                    {t("search.searchButton")}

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

                        {t("search.documentFound")}

                    </h2>


                    <p>

                        <strong>
                            {t("search.type")} :
                        </strong>{" "}

                        {result.document_type}

                    </p>


                    <p>

                        <strong>
                            {t("search.number")} :
                        </strong>{" "}

                        {result.document_number}

                    </p>


                    <p>

                        <FaMapMarkerAlt />

                        <strong>
                            {t("search.place")} :
                        </strong>{" "}

                        {result.place_found}

                    </p>


                    <p>

                        {t("search.matchDescription")}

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
                                t(
                                    "search.whatsappMessage",
                                    {
                                        number:
                                            result.document_number
                                    }
                                )
                            )}`}

                            target="_blank"

                            rel="noopener noreferrer"

                            className="contact-button whatsapp-button"

                        >

                            {t("search.whatsapp")}

                        </a>

                    )}


                    {/* =====================================
                        SMS
                    ===================================== */}

                    {result.telephone && (

                        <a

                            href={`sms:${result.telephone}?body=${encodeURIComponent(
                                t(
                                    "search.smsMessage",
                                    {
                                        number:
                                            result.document_number
                                    }
                                )
                            )}`}

                            className="contact-button sms-button"

                        >

                            {t("search.sms")}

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

                        {t("search.requestRecovery")}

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

                                {t(
                                    "search.recoveryRequest"
                                )}

                            </h3>


                            {/* DATE */}

                            <label>

                                <FaCalendarAlt />

                                {t(
                                    "search.desiredDate"
                                )}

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

                                        aria-label={t(
                                            "search.clearDate"
                                        )}

                                    >

                                        ×

                                    </button>

                                )}

                            </div>


                            {/* HEURE */}

                            <label>

                                <FaClock />

                                {t(
                                    "search.desiredTime"
                                )}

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

                                        aria-label={t(
                                            "search.clearTime"
                                        )}

                                    >

                                        ×

                                    </button>

                                )}

                            </div>


                            {/* POINT DE REMISE */}

                            <label>

                                <FaMapMarkerAlt />

                                {t(
                                    "search.handoverPoint"
                                )}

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

                                        {t(
                                            "search.choosePoint"
                                        )}

                                    </option>


                                    {loadingPoints ? (

                                        <option>

                                            {t(
                                                "search.loading"
                                            )}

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

                                        aria-label={t(
                                            "search.clearPoint"
                                        )}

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

                                {t(
                                    "search.sendRequest"
                                )}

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

