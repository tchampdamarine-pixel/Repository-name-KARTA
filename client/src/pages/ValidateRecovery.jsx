import { useState } from "react";

import {
    FaCheckCircle,
    FaKey
} from "react-icons/fa";

import api from "../services/api";

import "../styles/validateRecovery.css";


function ValidateRecovery() {

    const [code, setCode] = useState("");

    const [message, setMessage] = useState("");

    const [success, setSuccess] = useState(false);

    const [loading, setLoading] = useState(false);


    // =====================================
    // EFFACER LE CODE
    // =====================================

    const clearCode = () => {

        setCode("");

    };


    // =====================================
    // VALIDER LA REMISE
    // =====================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        setMessage("");

        setSuccess(false);


        const cleanCode = code.trim().toUpperCase();


        // Vérification du code

        if (!cleanCode) {

            setMessage(
                "Veuillez renseigner le code de validation."
            );

            return;

        }


        try {

            setLoading(true);


            // =====================================
            // ENVOYER LE CODE AU SERVEUR
            // =====================================

            const response = await api.put(
                "/recovery/validate",
                {
                    code: cleanCode
                }
            );


            // =====================================
            // SUCCÈS
            // =====================================

            setSuccess(true);

            setMessage(

                response.data.message ||

                "Remise confirmée avec succès"

            );


            // Vider le champ

            setCode("");


        } catch (error) {

            console.log(
                "Erreur validation remise :",
                error
            );


            setSuccess(false);


            setMessage(

                error.response?.data?.message ||

                "Erreur lors de la validation de la remise."

            );


        } finally {

            setLoading(false);

        }

    };


    return (

        <div className="validate-recovery-container">


            <div className="validate-recovery-card">


                {/* =====================================
                    HEADER
                ===================================== */}

                <div className="validate-recovery-header">


                    <FaCheckCircle />


                    <h1>
                        Validation de remise
                    </h1>


                    <p>

                        Confirmez la remise du document
                        retrouvé avec le code de validation
                        fourni par KARTA.

                    </p>


                </div>


                {/* =====================================
                    FORMULAIRE
                ===================================== */}

                <form
                    onSubmit={handleSubmit}
                    className="validate-recovery-form"
                >


                    <label>

                        <FaKey />

                        Code de validation

                    </label>


                    {/* =====================================
                        CHAMP AVEC CROIX
                    ===================================== */}

                    <div className="validate-input-wrapper">

                        <input

                            type="text"

                            value={code}

                            onChange={(e) =>
                                setCode(
                                    e.target.value.toUpperCase()
                                )
                            }

                            placeholder="Exemple : KR-192568"

                            maxLength="20"

                            required

                        />


                        {code && (

                            <button

                                type="button"

                                className="validate-clear-btn"

                                onClick={clearCode}

                                aria-label="Effacer le code"

                            >

                                ×

                            </button>

                        )}

                    </div>


                    {/* =====================================
                        BOUTON VALIDATION
                    ===================================== */}

                    <button

                        type="submit"

                        disabled={loading}

                    >

                        <FaCheckCircle />


                        {
                            loading

                                ? "Validation..."

                                : "Confirmer la remise"

                        }


                    </button>


                </form>


                {/* =====================================
                    MESSAGE
                ===================================== */}

                {
                    message &&

                    <div

                        className={
                            success

                                ? "validation-success"

                                : "validation-error"
                        }

                    >


                        {
                            success &&

                            <FaCheckCircle />

                        }


                        <span>

                            {message}

                        </span>


                    </div>

                }


            </div>


        </div>

    );

}


export default ValidateRecovery;

