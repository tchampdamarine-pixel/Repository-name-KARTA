import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
    FaHandshake,
    FaMapMarkerAlt,
    FaPaperPlane,
    FaCalendarAlt,
    FaClock,
    FaShieldAlt
} from "react-icons/fa";

import API from "../services/api";

import "../styles/document.css";
import "../styles/recovery.css";


function RecoveryRequest() {

    const { id } = useParams();


    const [points, setPoints] = useState([]);


    const [formData, setFormData] = useState({

        match_id: id,

        recovery_date: "",

        recovery_time: "",

        handover_point_id: ""

    });


    const [message, setMessage] = useState("");

    const [code, setCode] = useState("");


    // =====================================
    // CHARGER LES POINTS DE REMISE
    // =====================================

    useEffect(() => {

        loadPoints();

    }, []);


    const loadPoints = async () => {

        try {

            const response =
                await API.get("/handover-points");

            setPoints(response.data);

        } catch (error) {

            console.log(
                "Erreur chargement points",
                error
            );

        }

    };


    // =====================================
    // MODIFIER UN CHAMP
    // =====================================

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };


    // =====================================
    // EFFACER UN CHAMP
    // =====================================

    const clearField = (fieldName) => {

        setFormData({

            ...formData,

            [fieldName]: ""

        });

    };


    // =====================================
    // ENVOYER LA DEMANDE
    // =====================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response =
                await API.post(
                    "/recovery/request",
                    formData
                );


            setMessage(
                response.data.message
            );


            setCode(
                response.data.validation_code
            );


        } catch (error) {

            console.log(
                "Erreur création demande :",
                error
            );


            setMessage(

                error.response?.data?.message ||

                "Erreur création demande"

            );

        }

    };


    return (

        <div className="recovery-page">


            {/* =====================================
                EN-TÊTE
            ===================================== */}

            <div className="recovery-hero">

                <div className="recovery-hero-icon">

                    <FaHandshake />

                </div>


                <div>

                    <h1>
                        Demande de récupération
                    </h1>

                    <p>

                        Organisez la récupération de votre
                        document en toute sécurité.

                    </p>

                </div>

            </div>



            {/* =====================================
                INFORMATIONS
            ===================================== */}

            <div className="recovery-info-grid">


                <div className="recovery-info-card">

                    <div className="info-icon">

                        <FaShieldAlt />

                    </div>


                    <div>

                        <h3>
                            Récupération sécurisée
                        </h3>

                        <p>

                            Votre demande permet d'organiser
                            une remise vérifiée du document.

                        </p>

                    </div>

                </div>



                <div className="recovery-info-card">

                    <div className="info-icon">

                        <FaMapMarkerAlt />

                    </div>


                    <div>

                        <h3>
                            Point de remise
                        </h3>

                        <p>

                            Choisissez un lieu neutre pour
                            récupérer votre document.

                        </p>

                    </div>

                </div>


            </div>



            {/* =====================================
                MESSAGE
            ===================================== */}

            {
                message && (

                    <div className="recovery-message">

                        <div>

                            <strong>
                                {message}
                            </strong>


                            {
                                code && (

                                    <div className="validation-code">

                                        <span>
                                            Code de validation
                                        </span>


                                        <strong>
                                            {code}
                                        </strong>

                                    </div>

                                )
                            }

                        </div>

                    </div>

                )
            }



            {/* =====================================
                FORMULAIRE
            ===================================== */}

            <div className="recovery-form-card">


                <div className="form-title">

                    <div className="form-title-icon">

                        <FaHandshake />

                    </div>


                    <div>

                        <h2>
                            Planifier la récupération
                        </h2>

                        <p>

                            Indiquez la date, l'heure et le
                            point de remise souhaités.

                        </p>

                    </div>

                </div>



                <form
                    className="recovery-form"
                    onSubmit={handleSubmit}
                >


                    {/* =====================================
                        DATE
                    ===================================== */}

                    <div className="recovery-field">

                        <label>

                            <FaCalendarAlt />

                            Date de récupération

                        </label>


                        <div className="input-clear-wrapper">

                            <input

                                type="date"

                                name="recovery_date"

                                value={formData.recovery_date}

                                onChange={handleChange}

                                required

                            />


                            {
                                formData.recovery_date && (

                                    <button

                                        type="button"

                                        className="clear-input-btn"

                                        onClick={() =>
                                            clearField(
                                                "recovery_date"
                                            )
                                        }

                                        aria-label="Effacer la date"

                                    >

                                        ×

                                    </button>

                                )
                            }

                        </div>

                    </div>



                    {/* =====================================
                        HEURE
                    ===================================== */}

                    <div className="recovery-field">

                        <label>

                            <FaClock />

                            Heure de récupération

                        </label>


                        <div className="input-clear-wrapper">

                            <input

                                type="time"

                                name="recovery_time"

                                value={formData.recovery_time}

                                onChange={handleChange}

                                required

                            />


                            {
                                formData.recovery_time && (

                                    <button

                                        type="button"

                                        className="clear-input-btn"

                                        onClick={() =>
                                            clearField(
                                                "recovery_time"
                                            )
                                        }

                                        aria-label="Effacer l'heure"

                                    >

                                        ×

                                    </button>

                                )
                            }

                        </div>

                    </div>



                    {/* =====================================
                        POINT DE REMISE
                    ===================================== */}

                    <div className="recovery-field">

                        <label>

                            <FaMapMarkerAlt />

                            Point de remise

                        </label>


                        <select

                            name="handover_point_id"

                            value={formData.handover_point_id}

                            onChange={handleChange}

                            required

                        >

                            <option value="">

                                Choisir un point de remise

                            </option>


                            {
                                points.map(point => (

                                    <option

                                        key={point.id}

                                        value={point.id}

                                    >

                                        {point.name}

                                        {" - "}

                                        {point.address}

                                    </option>

                                ))
                            }

                        </select>

                    </div>



                    {/* =====================================
                        BOUTON
                    ===================================== */}

                    <button

                        className="recovery-submit"

                        type="submit"

                    >

                        <FaPaperPlane />

                        Envoyer la demande

                    </button>


                </form>

            </div>


        </div>

    );

}


export default RecoveryRequest;

