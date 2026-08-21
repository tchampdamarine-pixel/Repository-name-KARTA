import { useState } from "react";
import { FaBoxOpen, FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa";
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

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await createFoundDocument(formData);

            alert("Document retrouvé enregistré avec succès.");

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

                    <h1>Déclarer une pièce retrouvée</h1>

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

                <label>Type de document</label>

                <select
                    name="document_type"
                    value={formData.document_type}
                    onChange={handleChange}
                    required
                >

                    <option value="">Choisir un type</option>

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

                <label>Numéro du document</label>

                <input
                    type="text"
                    name="document_number"
                    value={formData.document_number}
                    onChange={handleChange}
                    placeholder="Ex : ID123456"
                    required
                />

                <label>

                    <FaMapMarkerAlt />

                    Lieu de découverte

                </label>

                <input
                    type="text"
                    name="place_found"
                    value={formData.place_found}
                    onChange={handleChange}
                    placeholder="Lieu où le document a été trouvé"
                    required
                />

                <label>

                    <FaCalendarAlt />

                    Date de découverte

                </label>

                <input
                    type="date"
                    name="date_found"
                    value={formData.date_found}
                    onChange={handleChange}
                    required
                />

                <button type="submit">

                    <FaBoxOpen />

                    Enregistrer la trouvaille

                </button>

            </form>

        </div>

    );

}

export default FoundDocument;