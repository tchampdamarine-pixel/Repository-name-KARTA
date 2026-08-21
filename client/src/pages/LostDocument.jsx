import { useState } from "react";

import {
    FaFileAlt,
    FaMapMarkerAlt,
    FaCalendarAlt,
    FaSave
} from "react-icons/fa";

import { createLostDocument } from "../services/lostDocumentService";

import "../styles/document.css";


function LostDocument() {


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





    const handleSubmit = async (e) => {

        e.preventDefault();


        try {


            const response = await createLostDocument(formData);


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







                <label>

                    Numéro du document

                </label>




                <input

                    type="text"

                    name="document_number"

                    value={formData.document_number}

                    onChange={handleChange}

                    placeholder="Numéro de la pièce"

                    required

                />







                <label>

                    <FaMapMarkerAlt />

                    Lieu de perte

                </label>




                <input

                    type="text"

                    name="loss_place"

                    value={formData.loss_place}

                    onChange={handleChange}

                    placeholder="Lieu où le document a été perdu"

                    required

                />







                <label>

                    <FaCalendarAlt />

                    Date de perte

                </label>




                <input

                    type="date"

                    name="loss_date"

                    value={formData.loss_date}

                    onChange={handleChange}

                    required

                />







                <label>

                    Description

                </label>




                <textarea

                    name="description"

                    value={formData.description}

                    onChange={handleChange}

                    placeholder="Informations complémentaires"

                />








                <button type="submit">


                    <FaSave />

                    Déclarer la perte


                </button>




            </form>




        </div>

    );


}



export default LostDocument;