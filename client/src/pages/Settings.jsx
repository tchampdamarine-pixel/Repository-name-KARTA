import { useState } from "react";

import {
    FaCog,
    FaSave
} from "react-icons/fa";

import "../styles/settings.css";


function Settings() {


    const [settings, setSettings] = useState({

        appName: "KRATA",

        email: "contact@krata.com",

        notifications: true

    });


    // =====================================
    // MODIFIER UN CHAMP
    // =====================================

    const handleChange = (e) => {

        const {
            name,
            value,
            type,
            checked
        } = e.target;


        setSettings({

            ...settings,

            [name]:
                type === "checkbox"
                    ? checked
                    : value

        });

    };


    // =====================================
    // EFFACER UN CHAMP
    // =====================================

    const clearField = (fieldName) => {

        setSettings({

            ...settings,

            [fieldName]: ""

        });

    };


    // =====================================
    // ENREGISTRER
    // =====================================

    const saveSettings = (e) => {

        e.preventDefault();


        console.log(settings);


        alert(
            "Paramètres enregistrés"
        );

    };


    // =====================================
    // AFFICHAGE
    // =====================================

    return (

        <div className="settings-container">


            <h1>

                <FaCog />

                Paramètres KRATA

            </h1>


            <form onSubmit={saveSettings}>


                {/* =====================================
                    NOM DE L'APPLICATION
                ===================================== */}

                <div>

                    <label>
                        Nom de l'application
                    </label>


                    <div className="settings-input-wrapper">

                        <input

                            type="text"

                            name="appName"

                            value={settings.appName}

                            onChange={handleChange}

                        />


                        {settings.appName && (

                            <button

                                type="button"

                                className="settings-clear-btn"

                                onClick={() =>
                                    clearField("appName")
                                }

                                aria-label="Effacer le nom de l'application"

                            >

                                ×

                            </button>

                        )}

                    </div>

                </div>


                {/* =====================================
                    EMAIL
                ===================================== */}

                <div>

                    <label>
                        Email de contact
                    </label>


                    <div className="settings-input-wrapper">

                        <input

                            type="email"

                            name="email"

                            value={settings.email}

                            onChange={handleChange}

                        />


                        {settings.email && (

                            <button

                                type="button"

                                className="settings-clear-btn"

                                onClick={() =>
                                    clearField("email")
                                }

                                aria-label="Effacer l'email"

                            >

                                ×

                            </button>

                        )}

                    </div>

                </div>


                {/* =====================================
                    NOTIFICATIONS
                ===================================== */}

                <div>

                    <label>

                        <input

                            type="checkbox"

                            name="notifications"

                            checked={
                                settings.notifications
                            }

                            onChange={handleChange}

                        />

                        Activer les notifications

                    </label>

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


export default Settings;

