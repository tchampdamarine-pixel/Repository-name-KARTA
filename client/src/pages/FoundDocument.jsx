import { useState } from "react";

import {
    FaBoxOpen,
    FaMapMarkerAlt,
    FaCalendarAlt
} from "react-icons/fa";

import { createFoundDocument } from "../services/foundDocumentService";

import "../styles/document.css";


function FoundDocument() {

    const [formData, setFormData] = useState({

        document_type: "",
        document_number: "",
        place_found: "",
        date_found: ""

    });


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

            await createFoundDocument(formData);


            alert(
                "Document retrouvé enregistré avec succès."
            );


            setFormData({

                document_type: "",
                document_number: "",
                place_found: "",
                date_found: ""

            });


        } catch (error) {

            console.log(error);


            alert(

                error.response?.data?.message ||

                "Erreur lors de l'enregistrement."

            );

        }

    };


    return (

        <div className="document-page">


            <div className="document-header">

                <FaBoxOpen />

                <div>

                    <h1>
                        Déclarer une pièce retrouvée
                    </h1>

                    <p>

                        Signalez un document retrouvé afin
                        d'aider son propriétaire à le récupérer.

                    </p>

                </div>

            </div>


            <form
                className="document-form"
                onSubmit={handleSubmit}
            >


                {/* TYPE DE DOCUMENT */}

                <label>
                    Type de document
                </label>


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


                {/* NUMÉRO */}

                <label>
                    Numéro du document
                </label>


                <div className="input-with-clear">

                    <input
                        type="text"
                        name="document_number"
                        value={formData.document_number}
                        onChange={handleChange}
                        placeholder="Ex : ID123456"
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


                {/* LIEU */}

                <label>

                    <FaMapMarkerAlt />

                    Lieu de découverte

                </label>


                <div className="input-with-clear">

                    <input
                        type="text"
                        name="place_found"
                        value={formData.place_found}
                        onChange={handleChange}
                        placeholder="Lieu où le document a été trouvé"
                        required
                    />


                    {formData.place_found && (

                        <button
                            type="button"
                            className="clear-field"
                            onClick={() =>
                                clearField("place_found")
                            }
                            aria-label="Effacer le lieu"
                        >
                            ×
                        </button>

                    )}

                </div>


                {/* DATE */}

                <label>

                    <FaCalendarAlt />

                    Date de découverte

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
                            aria-label="Effacer la date"
                        >
                            ×
                        </button>

                    )}

                </div>


                {/* BOUTON */}

                <button type="submit">

                    <FaBoxOpen />

                    Enregistrer la trouvaille

                </button>


            </form>

        </div>

    );

}


export default FoundDocument;

