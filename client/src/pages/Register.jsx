import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../services/api";

import "../styles/auth.css";


function Register(){


    const navigate = useNavigate();



    const [formData,setFormData] = useState({

        nom:"",
        prenom:"",
        email:"",
        telephone:"",
        password:""

    });



    const [message,setMessage] = useState("");





    const handleChange=(e)=>{


        setFormData({

            ...formData,

            [e.target.name]:e.target.value

        });


    };






    const handleSubmit=async(e)=>{


        e.preventDefault();



        try{


            await api.post(

                "/auth/register",

                formData

            );



            setMessage(
                "Compte créé avec succès."
            );



            setTimeout(()=>{

                navigate("/login");

            },1500);




        }catch(error){


            setMessage(

                error.response?.data?.message ||

                "Erreur lors de l'inscription"

            );


        }


    };





    return (

        <div className="login-page">


            <div className="login-left">


                <h1>
                    KARTA
                </h1>


                <h2>
                    Créez votre espace utilisateur
                </h2>


                <p>

                    Inscrivez-vous pour déclarer,
                    rechercher et récupérer vos documents
                    officiels.

                </p>


            </div>





            <div className="login-card">


                <h1>
                    Inscription KARTA
                </h1>




                {
                    message &&

                    <p className="error-message">

                        {message}

                    </p>

                }





                <form onSubmit={handleSubmit}>


                    <input

                        type="text"

                        name="nom"

                        placeholder="Nom"

                        value={formData.nom}

                        onChange={handleChange}

                        required

                    />




                    <input

                        type="text"

                        name="prenom"

                        placeholder="Prénom"

                        value={formData.prenom}

                        onChange={handleChange}

                        required

                    />





                    <input

                        type="email"

                        name="email"

                        placeholder="Adresse email"

                        value={formData.email}

                        onChange={handleChange}

                        required

                    />





                    <input

                        type="tel"

                        name="telephone"

                        placeholder="Téléphone"

                        value={formData.telephone}

                        onChange={handleChange}

                    />





                    <input

                        type="password"

                        name="password"

                        placeholder="Mot de passe"

                        value={formData.password}

                        onChange={handleChange}

                        required

                    />





                    <button type="submit">

                        Créer un compte

                    </button>




                </form>





                <p className="register-link">


                    Vous avez déjà un compte ?


                    <Link to="/login">

                        Se connecter

                    </Link>


                </p>




            </div>


        </div>

    );


}


export default Register;