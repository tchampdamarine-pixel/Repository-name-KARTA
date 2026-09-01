import { useState } from "react";

import {
    FaFileAlt,
    FaMapMarkerAlt,
    FaCalendarAlt,
    FaSave
} from "react-icons/fa";

import { createLostDocument } from "../services/lostDocumentService";

import "../styles/document.css";

import { useTranslation } from "react-i18next";


function LostDocument() {

    const { t } = useTranslation();


    const [formData, setFormData] = useState({

        document_type: "",
        document_number: "",
        loss_place: "",
        loss_date: "",
        description: "",
        other_document_type: "",
        custom_document_type: ""

    });


    const [message, setMessage] = useState("");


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
    // ENREGISTRER LA PERTE
    // =====================================

    const handleSubmit = async (e) => {

        e.preventDefault();


        try {

            /*
             * Si "Autre" est sélectionné,
             * on récupère le type choisi dans
             * la deuxième liste.
             *
             * Si "Autre document officiel" est choisi,
             * on utilise le type personnalisé.
             */

            let finalDocumentType =
                formData.document_type;


            if (formData.document_type === "Autre") {

                if (
                    formData.other_document_type ===
                    "Autre document officiel"
                ) {

                    finalDocumentType =
                        formData.custom_document_type;

                } else {

                    finalDocumentType =
                        formData.other_document_type;

                }

            }


            const dataToSend = {

                ...formData,

                document_type: finalDocumentType

            };


            const response =
                await createLostDocument(dataToSend);


            console.log(
                "Document perdu enregistré :",
                response.data
            );


            setMessage(
                t("lostDocument.success")
            );


            setFormData({

                document_type: "",
                document_number: "",
                loss_place: "",
                loss_date: "",
                description: "",
                other_document_type: "",
                custom_document_type: ""

            });


        } catch (error) {

            console.log(
                "========== ERREUR =========="
            );

            console.log(error);


            if (error.response) {

                console.log(
                    "Status :",
                    error.response.status
                );


                console.log(
                    "Data :",
                    error.response.data
                );

            }


            setMessage(

                error.response?.data?.message ||

                t("lostDocument.error")

            );

        }

    };


    return (

        <div className="document-container">


            {/* =====================================
                EN-TÊTE
            ===================================== */}

            <div className="document-header">

                <h1>

                    <FaFileAlt />

                    {t("lostDocument.title")}

                </h1>


                <p>

                    {t("lostDocument.description")}

                </p>

            </div>


            {/* =====================================
                MESSAGE
            ===================================== */}

            {
                message && (

                    <div className="message">

                        {message}

                    </div>

                )
            }


            {/* =====================================
                FORMULAIRE
            ===================================== */}

            <form

                className="document-form"

                onSubmit={handleSubmit}

            >


                {/* =====================================
                    TYPE DE DOCUMENT
                ===================================== */}

                <label>

                    {t("lostDocument.documentType")}

                </label>


                <div className="input-with-clear">

                    <select

                        name="document_type"

                        value={formData.document_type}

                        onChange={handleChange}

                        required

                    >

                        <option value="">

                            {t("lostDocument.chooseType")}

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


                        <option value="Autre">

                            {t("lostDocument.types.other")}

                        </option>

                    </select>


                    {formData.document_type && (

                        <button

                            type="button"

                            className="clear-field"

                            onClick={() =>
                                clearField("document_type")
                            }

                            aria-label={
                                t(
                                    "lostDocument.clearDocumentType"
                                )
                            }

                        >

                            ×

                        </button>

                    )}

                </div>


                {/* =====================================
                    AUTRES PIÈCES OFFICIELLES
                ===================================== */}

                {formData.document_type === "Autre" && (

                    <>

                        <label>

                            {t(
                                "lostDocument.otherDocumentType"
                            )}

                        </label>


                        <div className="input-with-clear">

                            <select

                                name="other_document_type"

                                value={
                                    formData.other_document_type
                                }

                                onChange={handleChange}

                                required

                            >

                                <option value="">

                                    {t(
                                        "lostDocument.chooseOtherDocument"
                                    )}

                                </option>


                                <option value="Carte de séjour">

                                    {t(
                                        "lostDocument.otherTypes.residenceCard"
                                    )}

                                </option>


                                <option value="Carte professionnelle">

                                    {t(
                                        "lostDocument.otherTypes.professionalCard"
                                    )}

                                </option>


                                <option value="Carte d'électeur">

                                    {t(
                                        "lostDocument.otherTypes.voterCard"
                                    )}

                                </option>


                                <option value="Carte d'identification">

                                    {t(
                                        "lostDocument.otherTypes.identificationCard"
                                    )}

                                </option>


                                <option value="Acte de naissance">

                                    {t(
                                        "lostDocument.otherTypes.birthCertificate"
                                    )}

                                </option>


                                <option value="Acte de mariage">

                                    {t(
                                        "lostDocument.otherTypes.marriageCertificate"
                                    )}

                                </option>


                                <option value="Carte d'assurance">

                                    {t(
                                        "lostDocument.otherTypes.insuranceCard"
                                    )}

                                </option>


                                <option value="Carte d'ancien combattant">

                                    {t(
                                        "lostDocument.otherTypes.veteranCard"
                                    )}

                                </option>


                                <option value="Autre document officiel">

                                    {t(
                                        "lostDocument.otherTypes.otherOfficialDocument"
                                    )}

                                </option>

                            </select>


                            {formData.other_document_type && (

                                <button

                                    type="button"

                                    className="clear-field"

                                    onClick={() =>
                                        clearField(
                                            "other_document_type"
                                        )
                                    }

                                    aria-label={
                                        t(
                                            "lostDocument.clearOtherDocumentType"
                                        )
                                    }

                                >

                                    ×

                                </button>

                            )}

                        </div>


                        {/* =====================================
                            PRÉCISER LE DOCUMENT
                        ===================================== */}

                        {formData.other_document_type ===
                            "Autre document officiel" && (

                            <div>

                                <label>

                                    {t(
                                        "lostDocument.specifyOtherDocument"
                                    )}

                                </label>


                                <div className="input-with-clear">

                                    <input

                                        type="text"

                                        name="custom_document_type"

                                        value={
                                            formData.custom_document_type
                                        }

                                        onChange={handleChange}

                                        placeholder={
                                            t(
                                                "lostDocument.specifyOtherDocumentPlaceholder"
                                            )
                                        }

                                        required

                                    />


                                    {formData.custom_document_type && (

                                        <button

                                            type="button"

                                            className="clear-field"

                                            onClick={() =>
                                                clearField(
                                                    "custom_document_type"
                                                )
                                            }

                                            aria-label={
                                                t(
                                                    "lostDocument.clearCustomDocumentType"
                                                )
                                            }

                                        >

                                            ×

                                        </button>

                                    )}

                                </div>

                            </div>

                        )}

                    </>

                )}


                {/* =====================================
                    NUMÉRO DU DOCUMENT
                ===================================== */}

                <label>

                    {t("lostDocument.documentNumber")}

                </label>


                <div className="input-with-clear">

                    <input

                        type="text"

                        name="document_number"

                        value={formData.document_number}

                        onChange={handleChange}

                        placeholder={
                            t(
                                "lostDocument.documentNumberPlaceholder"
                            )
                        }

                        required

                    />


                    {formData.document_number && (

                        <button

                            type="button"

                            className="clear-field"

                            onClick={() =>
                                clearField("document_number")
                            }

                            aria-label={
                                t(
                                    "lostDocument.clearDocumentNumber"
                                )
                            }

                        >

                            ×

                        </button>

                    )}

                </div>


                {/* =====================================
                    LIEU DE PERTE
                ===================================== */}

                <label>

                    <FaMapMarkerAlt />

                    {t("lostDocument.lossPlace")}

                </label>


                <div className="input-with-clear">

                    <input

                        type="text"

                        name="loss_place"

                        value={formData.loss_place}

                        onChange={handleChange}

                        placeholder={
                            t(
                                "lostDocument.lossPlacePlaceholder"
                            )
                        }

                        required

                    />


                    {formData.loss_place && (

                        <button

                            type="button"

                            className="clear-field"

                            onClick={() =>
                                clearField("loss_place")
                            }

                            aria-label={
                                t(
                                    "lostDocument.clearLossPlace"
                                )
                            }

                        >

                            ×

                        </button>

                    )}

                </div>


                {/* =====================================
                    DATE DE PERTE
                ===================================== */}

                <label>

                    <FaCalendarAlt />

                    {t("lostDocument.lossDate")}

                </label>


                <div className="input-with-clear">

                    <input

                        type="date"

                        name="loss_date"

                        value={formData.loss_date}

                        onChange={handleChange}

                        required

                    />


                    {formData.loss_date && (

                        <button

                            type="button"

                            className="clear-field"

                            onClick={() =>
                                clearField("loss_date")
                            }

                            aria-label={
                                t(
                                    "lostDocument.clearLossDate"
                                )
                            }

                        >

                            ×

                        </button>

                    )}

                </div>


                {/* =====================================
                    DESCRIPTION
                ===================================== */}

                <label>

                    {t("lostDocument.descriptionLabel")}

                </label>


                <div className="input-with-clear textarea-container">

                    <textarea

                        name="description"

                        value={formData.description}

                        onChange={handleChange}

                        placeholder={
                            t(
                                "lostDocument.descriptionPlaceholder"
                            )
                        }

                    />


                    {formData.description && (

                        <button

                            type="button"

                            className="clear-field"

                            onClick={() =>
                                clearField("description")
                            }

                            aria-label={
                                t(
                                    "lostDocument.clearDescription"
                                )
                            }

                        >

                            ×

                        </button>

                    )}

                </div>


                {/* =====================================
                    BOUTON
                ===================================== */}

                <button type="submit">

                    <FaSave />

                    {t("lostDocument.submit")}

                </button>


            </form>

        </div>

    );

}


export default LostDocument;

