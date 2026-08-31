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
        description: ""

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


    const handleSubmit = async (e) => {

        e.preventDefault();


        try {

            const response =
                await createLostDocument(formData);


            console.log(
                "Document perdu enregistré :",
                response.data
            );


            setMessage(
                "Déclaration de perte enregistrée avec succès."
            );


            setFormData({

                document_type: "",
                document_number: "",
                loss_place: "",
                loss_date: "",
                description: ""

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

                "Erreur lors de l'enregistrement."

            );

        }

    };


    return (

        <div className="document-container">


            <div className="document-header">

                <h1>

                    <FaFileAlt />

                    Déclarer une pièce perdue

                </h1>


                <p>

                    Signalez votre document perdu afin
                    de faciliter sa récupération.

                </p>

            </div>


            {
                message && (

                    <div className="message">

                        {message}

                    </div>

                )
            }


            <form

                className="document-form"

                onSubmit={handleSubmit}

            >


                {/* =====================================
                    TYPE DE DOCUMENT
                ===================================== */}

                <label>

                    Type de document

                </label>


                <div className="input-with-clear">

                    <select

                        name="document_type"

                        value={formData.document_type}

                        onChange={handleChange}

                        required

                    >

                        <option value="">

                            Choisir un type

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


                        <option value="Autre">

                            Autre

                        </option>

                    </select>


                    {formData.document_type && (

                        <button

                            type="button"

                            className="clear-field"

                            onClick={() =>
                                clearField("document_type")
                            }

                            aria-label="Effacer le type de document"

                        >

                            ×

                        </button>

                    )}

                </div>


                {/* =====================================
                    NUMERO DU DOCUMENT
                ===================================== */}

                <label>

                    Numéro du document

                </label>


                <div className="input-with-clear">

                    <input

                        type="text"

                        name="document_number"

                        value={formData.document_number}

                        onChange={handleChange}

                        placeholder="Numéro de la pièce"

                        required

                    />


                    {formData.document_number && (

                        <button

                            type="button"

                            className="clear-field"

                            onClick={() =>
                                clearField("document_number")
                            }

                            aria-label="Effacer le numéro du document"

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

                    Lieu de perte

                </label>


                <div className="input-with-clear">

                    <input

                        type="text"

                        name="loss_place"

                        value={formData.loss_place}

                        onChange={handleChange}

                        placeholder="Lieu où le document a été perdu"

                        required

                    />


                    {formData.loss_place && (

                        <button

                            type="button"

                            className="clear-field"

                            onClick={() =>
                                clearField("loss_place")
                            }

                            aria-label="Effacer le lieu de perte"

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

                    Date de perte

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

                            aria-label="Effacer la date de perte"

                        >

                            ×

                        </button>

                    )}

                </div>


                {/* =====================================
                    DESCRIPTION
                ===================================== */}

                <label>

                    Description

                </label>


                <div className="input-with-clear textarea-container">

                    <textarea

                        name="description"

                        value={formData.description}

                        onChange={handleChange}

                        placeholder="Informations complémentaires"

                    />


                    {formData.description && (

                        <button

                            type="button"

                            className="clear-field"

                            onClick={() =>
                                clearField("description")
                            }

                            aria-label="Effacer la description"

                        >

                            ×

                        </button>

                    )}

                </div>


                {/* =====================================
                    BOUTON ENREGISTRER
                ===================================== */}

                <button type="submit">

                    <FaSave />

                    Déclarer la perte

                </button>


            </form>

        </div>

    );

}


export default LostDocument;

