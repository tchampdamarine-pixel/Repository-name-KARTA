import { useState } from "react";

import {
    FaBoxOpen,
    FaMapMarkerAlt,
    FaCalendarAlt
} from "react-icons/fa";

import { createFoundDocument } from "../services/foundDocumentService";

import "../styles/document.css";

import { useTranslation } from "react-i18next";


function FoundDocument() {

    const { t } = useTranslation();


    const [formData, setFormData] = useState({

        document_type: "",
        document_number: "",
        place_found: "",
        date_found: "",
        other_document_type: ""

    });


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
    // ENREGISTREMENT
    // =====================================

    const handleSubmit = async (e) => {

        e.preventDefault();


        try {

            /*
             * Si l'utilisateur choisit "Autre",
             * on utilise le document officiel sélectionné.
             *
             * Si "Autre document officiel" est choisi,
             * on utilise le nom personnalisé.
             */

            const dataToSend = {

                ...formData,

                document_type:
                    formData.document_type === "Autre"
                        ? formData.other_document_type
                        : formData.document_type

            };


            await createFoundDocument(dataToSend);


            alert(
                t("foundDocument.success")
            );


            setFormData({

                document_type: "",
                document_number: "",
                place_found: "",
                date_found: "",
                other_document_type: ""

            });


        } catch (error) {

            console.log(error);


            alert(

                error.response?.data?.message ||

                t("foundDocument.error")

            );

        }

    };


    return (

        <div className="document-page">


            {/* =====================================
                EN-TÊTE
            ===================================== */}

            <div className="document-header">

                <FaBoxOpen />

                <div>

                    <h1>

                        {t("foundDocument.title")}

                    </h1>


                    <p>

                        {t("foundDocument.description")}

                    </p>

                </div>

            </div>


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

                    {t("foundDocument.documentType")}

                </label>


                <div className="input-with-clear">

                    <select

                        name="document_type"

                        value={formData.document_type}

                        onChange={handleChange}

                        required

                    >

                        <option value="">

                            {t("foundDocument.chooseType")}

                        </option>


                        <option value="Carte Nationale d'Identité">

                            {t("foundDocument.types.cni")}

                        </option>


                        <option value="Passeport">

                            {t("foundDocument.types.passport")}

                        </option>


                        <option value="Permis de conduire">

                            {t("foundDocument.types.driverLicense")}

                        </option>


                        <option value="Carte d'étudiant">

                            {t("foundDocument.types.studentCard")}

                        </option>


                        <option value="Autre">

                            {t("foundDocument.types.other")}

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
                                t("foundDocument.clearDocumentType")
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

        {t("foundDocument.otherDocumentType")}

    </label>


    <div className="input-with-clear">

        <select

            name="other_document_type"

            value={formData.other_document_type}

            onChange={handleChange}

            required

        >

            <option value="">

                {t("foundDocument.chooseOtherDocument")}

            </option>


            <option value="Carte de séjour">

                {t("otherTypes.residenceCard")}

            </option>


            <option value="Carte professionnelle">

                {t("otherTypes.professionalCard")}

            </option>


            <option value="Carte d'électeur">

                {t("otherTypes.voterCard")}

            </option>


            <option value="Carte d'identification">

                {t("otherTypes.identificationCard")}

            </option>


            <option value="Acte de naissance">

                {t("otherTypes.birthCertificate")}

            </option>


            <option value="Acte de mariage">

                {t("otherTypes.marriageCertificate")}

            </option>


            <option value="Carte d'assurance">

                {t("otherTypes.insuranceCard")}

            </option>


            <option value="Carte d'ancien combattant">

                {t("otherTypes.veteranCard")}

            </option>


            <option value="Autre document officiel">

                {t("otherTypes.otherOfficialDocument")}

            </option>

        </select>


        {formData.other_document_type && (

            <button

                type="button"

                className="clear-field"

                onClick={() =>
                    clearField("other_document_type")
                }

                aria-label={
                    t("foundDocument.clearOtherDocumentType")
                }

            >

                ×

            </button>

        )}

    </div>


    {/* =====================================
        PRÉCISER AUTRE DOCUMENT OFFICIEL
    ===================================== */}

    {formData.other_document_type ===
        "Autre document officiel" && (

        <div>

            <label>

                {t(
                    "foundDocument.specifyOtherDocument"
                )}

            </label>


            <div className="input-with-clear">

                <input

                    type="text"

                    name="other_document_type"

                    value=""

                    onChange={(e) => {

                        setFormData({

                            ...formData,

                            other_document_type:
                                e.target.value

                        });

                    }}

                    placeholder={
                        t(
                            "foundDocument.specifyOtherDocumentPlaceholder"
                        )
                    }

                    required

                />

            </div>

        </div>

    )}

</>


)}

                        {/* =====================================
                            PRÉCISER AUTRE DOCUMENT OFFICIEL
                        ===================================== */}

                        {formData.other_document_type ===
                            "Autre document officiel" && (

                            <div>

                                <label>

                                    {t(
                                        "foundDocument.specifyOtherDocument"
                                    )}

                                </label>


                                <div className="input-with-clear">

                                    <input

                                        type="text"

                                        name="other_document_type"

                                        value={
                                            formData.other_document_type ===
                                            "Autre document officiel"
                                                ? ""
                                                : formData.other_document_type
                                        }

                                        onChange={(e) => {

                                            setFormData({

                                                ...formData,

                                                other_document_type:
                                                    e.target.value

                                            });

                                        }}

                                        placeholder={
                                            t(
                                                "foundDocument.specifyOtherDocumentPlaceholder"
                                            )
                                        }

                                        required

                                    />

                                </div>

                            </div>

                        )}

                


                {/* =====================================
                    NUMÉRO
                ===================================== */}

                <label>

                    {t("foundDocument.documentNumber")}

                </label>


                <div className="input-with-clear">

                    <input

                        type="text"

                        name="document_number"

                        value={formData.document_number}

                        onChange={handleChange}

                        placeholder={
                            t(
                                "foundDocument.documentNumberPlaceholder"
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
                                t("foundDocument.clearDocumentNumber")
                            }

                        >

                            ×

                        </button>

                    )}

                </div>


                {/* =====================================
                    LIEU
                ===================================== */}

                <label>

                    <FaMapMarkerAlt />

                    {t("foundDocument.placeFound")}

                </label>


                <div className="input-with-clear">

                    <input

                        type="text"

                        name="place_found"

                        value={formData.place_found}

                        onChange={handleChange}

                        placeholder={
                            t(
                                "foundDocument.placeFoundPlaceholder"
                            )
                        }

                        required

                    />


                    {formData.place_found && (

                        <button

                            type="button"

                            className="clear-field"

                            onClick={() =>
                                clearField("place_found")
                            }

                            aria-label={
                                t("foundDocument.clearPlace")
                            }

                        >

                            ×

                        </button>

                    )}

                </div>


                {/* =====================================
                    DATE
                ===================================== */}

                <label>

                    <FaCalendarAlt />

                    {t("foundDocument.dateFound")}

                </label>


                <div className="input-with-clear">

                    <input

                        type="date"

                        name="date_found"

                        value={formData.date_found}

                        onChange={handleChange}

                        required

                    />


                    {formData.date_found && (

                        <button

                            type="button"

                            className="clear-field"

                            onClick={() =>
                                clearField("date_found")
                            }

                            aria-label={
                                t("foundDocument.clearDate")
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

                    <FaBoxOpen />

                    {t("foundDocument.submit")}

                </button>


            </form>

        </div>

    );

}


export default FoundDocument;

