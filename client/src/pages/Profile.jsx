import { useEffect, useState } from "react";
import axios from "axios";

import {
    FaUser,
    FaSave
} from "react-icons/fa";

import { useTranslation } from "react-i18next";

import "../styles/profile.css";


function Profile() {

    const { t } = useTranslation();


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
                t("profile.success")
            );


        } catch (error) {

            console.log(error);

        }

    };


    // =====================================
    // CHARGEMENT
    // =====================================

    if (loading) {

        return (

            <div className="profile-container">

                <h2>

                    {t("profile.loading")}

                </h2>

            </div>

        );

    }


    // =====================================
    // AFFICHAGE
    // =====================================

    return (

        <div className="profile-container">


            <h1>

                <FaUser />

                {t("profile.title")}

            </h1>


            <form onSubmit={updateProfile}>


                {/* =====================================
                    NOM
                ===================================== */}

                <label>
                    {t("profile.lastName")}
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

                            aria-label={t("profile.clearLastName")}

                        >

                            ×

                        </button>

                    )}

                </div>


                {/* =====================================
                    PRÉNOM
                ===================================== */}

                <label>
                    {t("profile.firstName")}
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

                            aria-label={t("profile.clearFirstName")}

                        >

                            ×

                        </button>

                    )}

                </div>


                {/* =====================================
                    EMAIL
                ===================================== */}

                <label>
                    {t("profile.email")}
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
                    {t("profile.phone")}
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

                            aria-label={t("profile.clearPhone")}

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

                    {t("profile.save")}

                </button>


            </form>


        </div>

    );

}


export default Profile;