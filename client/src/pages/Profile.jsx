import { useEffect, useState } from "react";
import axios from "axios";

import {
    FaUser,
    FaSave
} from "react-icons/fa";

import "../styles/profile.css";


function Profile() {


    const [profile, setProfile] = useState({

        nom: "",
        prenom: "",
        email: "",
        telephone: ""

    });


    const [loading, setLoading] = useState(true);


    // =====================================
    // RÉCUPÉRER LE PROFIL
    // =====================================

    useEffect(() => {

        getProfile();

    }, []);


    const getProfile = async () => {

        try {

            const token =
                localStorage.getItem("token");


            const response = await axios.get(

                "http://localhost:5000/api/profile",

                {

                    headers: {

                        Authorization:
                            `Bearer ${token}`

                    }

                }

            );


            setProfile(response.data);


        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);

        }

    };


    // =====================================
    // MODIFIER UN CHAMP
    // =====================================

    const handleChange = (e) => {

        setProfile({

            ...profile,

            [e.target.name]: e.target.value

        });

    };


    // =====================================
    // EFFACER UN CHAMP
    // =====================================

    const clearField = (fieldName) => {

        setProfile({

            ...profile,

            [fieldName]: ""

        });

    };


    // =====================================
    // MODIFIER LE PROFIL
    // =====================================

    const updateProfile = async (e) => {

        e.preventDefault();


        try {

            const token =
                localStorage.getItem("token");


            await axios.put(

                "http://localhost:5000/api/profile",

                {

                    nom: profile.nom,

                    prenom: profile.prenom,

                    telephone: profile.telephone

                },

                {

                    headers: {

                        Authorization:
                            `Bearer ${token}`

                    }

                }

            );


            alert(
                "Profil mis à jour avec succès"
            );


        } catch (error) {

            console.log(error);

        }

    };


    // =====================================
    // CHARGEMENT
    // =====================================

    if (loading) {

        return <h2>Chargement...</h2>;

    }


    // =====================================
    // AFFICHAGE
    // =====================================

    return (

        <div className="profile-container">


            <h1>

                <FaUser />

                Mon Profil

            </h1>


            <form onSubmit={updateProfile}>


                {/* =====================================
                    NOM
                ===================================== */}

                <label>
                    Nom
                </label>


                <div className="profile-input-wrapper">

                    <input

                        type="text"

                        name="nom"

                        value={profile.nom || ""}

                        onChange={handleChange}

                    />


                    {profile.nom && (

                        <button

                            type="button"

                            className="profile-clear-btn"

                            onClick={() =>
                                clearField("nom")
                            }

                            aria-label="Effacer le nom"

                        >

                            ×

                        </button>

                    )}

                </div>


                {/* =====================================
                    PRÉNOM
                ===================================== */}

                <label>
                    Prénom
                </label>


                <div className="profile-input-wrapper">

                    <input

                        type="text"

                        name="prenom"

                        value={profile.prenom || ""}

                        onChange={handleChange}

                    />


                    {profile.prenom && (

                        <button

                            type="button"

                            className="profile-clear-btn"

                            onClick={() =>
                                clearField("prenom")
                            }

                            aria-label="Effacer le prénom"

                        >

                            ×

                        </button>

                    )}

                </div>


                {/* =====================================
                    EMAIL
                ===================================== */}

                <label>
                    Email
                </label>


                <input

                    type="email"

                    value={profile.email || ""}

                    disabled

                />


                {/* =====================================
                    TÉLÉPHONE
                ===================================== */}

                <label>
                    Téléphone
                </label>


                <div className="profile-input-wrapper">

                    <input

                        type="text"

                        name="telephone"

                        value={profile.telephone || ""}

                        onChange={handleChange}

                    />


                    {profile.telephone && (

                        <button

                            type="button"

                            className="profile-clear-btn"

                            onClick={() =>
                                clearField("telephone")
                            }

                            aria-label="Effacer le téléphone"

                        >

                            ×

                        </button>

                    )}

                </div>


                {/* =====================================
                    ENREGISTRER
                ===================================== */}

                <button type="submit">

                    <FaSave />

                    Enregistrer

                </button>


            </form>


        </div>

    );

}


export default Profile;

