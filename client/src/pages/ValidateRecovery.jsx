import { useState } from "react";

import {
    FaCheckCircle,
    FaKey
} from "react-icons/fa";

import api from "../services/api";

import "../styles/validateRecovery.css";

import { useTranslation } from "react-i18next";


function ValidateRecovery() {


    const { t } = useTranslation();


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


        const cleanCode =
            code.trim().toUpperCase();


        // =====================================
        // VÉRIFICATION DU CODE
        // =====================================

        if (!cleanCode) {

            setMessage(
                t("validateRecovery.emptyCode")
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

                t("validateRecovery.success")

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

                t("validateRecovery.error")

            );


        } finally {

            setLoading(false);

        }

    };


    // =====================================
    // AFFICHAGE
    // =====================================

    return (

        <div className="validate-recovery-container">


            <div className="validate-recovery-card">


                {/* =====================================
                    HEADER
                ===================================== */}

                <div className="validate-recovery-header">


                    <FaCheckCircle />


                    <h1>

                        {t(
                            "validateRecovery.title"
                        )}

                    </h1>


                    <p>

                        {t(
                            "validateRecovery.description"
                        )}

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

                        {t(
                            "validateRecovery.codeLabel"
                        )}

                    </label>


                    {/* =====================================
                        CHAMP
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

                            placeholder={t(
                                "validateRecovery.placeholder"
                            )}

                            maxLength="20"

                            required

                        />


                        {code && (

                            <button

                                type="button"

                                className="validate-clear-btn"

                                onClick={clearCode}

                                aria-label={t(
                                    "validateRecovery.clear"
                                )}

                            >

                                ×

                            </button>

                        )}

                    </div>


                    {/* =====================================
                        BOUTON
                    ===================================== */}

                    <button

                        type="submit"

                        disabled={loading}

                    >

                        <FaCheckCircle />


                        {

                            loading

                                ? t(
                                    "validateRecovery.validating"
                                )

                                : t(
                                    "validateRecovery.confirm"
                                )

                        }


                    </button>


                </form>


                {/* =====================================
                    MESSAGE
                ===================================== */}

                {message && (

                    <div

                        className={
                            success
                                ? "validation-success"
                                : "validation-error"
                        }

                    >

                        {success && (

                            <FaCheckCircle />

                        )}


                        <span>

                            {message}

                        </span>


                    </div>

                )}


            </div>


        </div>

    );

}


export default ValidateRecovery;
