import { useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";

import "../styles/auth.css";


function Login(){

    const navigate = useNavigate();


    const [formData, setFormData] = useState({

        email:"",
        password:""

    });


    const [error, setError] = useState("");




    const handleChange = (e)=>{

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };





    const handleSubmit = async(e)=>{

        e.preventDefault();


        try{


            const response = await api.post(

                "/auth/login",

                formData

            );



            const {

                token,

                user

            } = response.data;





            localStorage.setItem(

                "token",

                token

            );



            localStorage.setItem(

                "user",

                JSON.stringify(user)

            );





            if(user.role === "admin"){

                navigate("/admin");

            }
            else{

                navigate("/dashboard");

            }



        }
        catch(error){


            console.log(error);


            setError(

                error.response?.data?.message ||

                "Erreur de connexion"

            );


        }


    };





    return (

        <div className="auth-container">



            <div className="login-left">


                <h1>

                    KARTA

                </h1>


                <h2>

                    Retrouvez vos documents officiels facilement

                </h2>


                <p>

                    La plateforme qui aide à déclarer,
                    rechercher et récupérer les pièces
                    d'identité perdues ou retrouvées.

                </p>



            </div>







            <div className="login-card">


                <h1>

                    Connexion KARTA

                </h1>





                {
                    error &&

                    <p className="error-message">

                        {error}

                    </p>
                }





                <form onSubmit={handleSubmit}>


                    <div className="input-group">


                        <label>

                            Email

                        </label>



                        <input

                            type="email"

                            name="email"

                            placeholder="Votre adresse email"

                            value={formData.email}

                            onChange={handleChange}

                            required

                        />


                    </div>







                    <div className="input-group">


                        <label>

                            Mot de passe

                        </label>



                        <input

                            type="password"

                            name="password"

                            placeholder="Votre mot de passe"

                            value={formData.password}

                            onChange={handleChange}

                            required

                        />


                    </div>







                    <button type="submit">


                        Se connecter


                    </button>





                </form>







                <p className="register-link">


                    Vous n'avez pas encore de compte ?


                    <a href="/register">

                        S'inscrire

                    </a>


                </p>





            </div>





        </div>


    );

}


export default Login;