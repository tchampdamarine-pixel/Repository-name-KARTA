import { useEffect, useState } from "react";
import axios from "axios";

import {
    FaUser,
    FaSave
} from "react-icons/fa";

import "../styles/profile.css";


function Profile(){


    const [profile,setProfile] = useState({

        nom:"",
        prenom:"",
        email:"",
        telephone:""

    });


    const [loading,setLoading] = useState(true);





    useEffect(()=>{


        getProfile();


    },[]);





    // Récupérer le profil

    const getProfile = async()=>{


        try{


            const token =
            localStorage.getItem("token");



            const response = await axios.get(

                "http://localhost:5000/api/profile",

                {

                    headers:{

                        Authorization:
                        `Bearer ${token}`

                    }

                }

            );



            setProfile(response.data);



        }catch(error){


            console.log(error);


        }
        finally{

            setLoading(false);

        }


    };





    const handleChange=(e)=>{


        setProfile({

            ...profile,

            [e.target.name]:e.target.value

        });


    };





    // Modifier profil

    const updateProfile = async(e)=>{


        e.preventDefault();



        try{


            const token =
            localStorage.getItem("token");



            await axios.put(

                "http://localhost:5000/api/profile",

                {

                    nom:profile.nom,

                    prenom:profile.prenom,

                    telephone:profile.telephone

                },

                {

                    headers:{

                        Authorization:
                        `Bearer ${token}`

                    }

                }

            );



            alert(
                "Profil mis à jour avec succès"
            );



        }catch(error){


            console.log(error);


        }


    };





    if(loading){

        return <h2>Chargement...</h2>;

    }





    return (

        <div className="profile-container">


            <h1>

                <FaUser />

                Mon Profil

            </h1>




            <form onSubmit={updateProfile}>


                <label>
                    Nom
                </label>


                <input

                    type="text"

                    name="nom"

                    value={profile.nom || ""}

                    onChange={handleChange}

                />





                <label>
                    Prénom
                </label>


                <input

                    type="text"

                    name="prenom"

                    value={profile.prenom || ""}

                    onChange={handleChange}

                />





                <label>
                    Email
                </label>


                <input

                    type="email"

                    value={profile.email || ""}

                    disabled

                />





                <label>
                    Téléphone
                </label>


                <input

                    type="text"

                    name="telephone"

                    value={profile.telephone || ""}

                    onChange={handleChange}

                />





                <button type="submit">


                    <FaSave />

                    Enregistrer


                </button>



            </form>


        </div>

    );

}


export default Profile;