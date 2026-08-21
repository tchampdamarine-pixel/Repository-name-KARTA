import { useState } from "react";

import {
    FaCog,
    FaSave
} from "react-icons/fa";

import "../styles/settings.css";

function Settings(){


    const [settings,setSettings] = useState({

        appName:"KRATA",

        email:"contact@krata.com",

        notifications:true

    });





    const handleChange = (e)=>{


        const {name,value,type,checked}=e.target;


        setSettings({

            ...settings,

            [name]:
            type === "checkbox"
            ? checked
            : value

        });


    };





    const saveSettings = (e)=>{


        e.preventDefault();


        console.log(settings);


        alert(
            "Paramètres enregistrés"
        );


    };





    return (

        <div className="settings-container">


            <h1>

                <FaCog />

                Paramètres KRATA

            </h1>




            <form onSubmit={saveSettings}>


                <div>

                    <label>
                        Nom de l'application
                    </label>


                    <input

                        type="text"

                        name="appName"

                        value={settings.appName}

                        onChange={handleChange}

                    />

                </div>





                <div>

                    <label>
                        Email de contact
                    </label>


                    <input

                        type="email"

                        name="email"

                        value={settings.email}

                        onChange={handleChange}

                    />

                </div>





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





                <button type="submit">


                    <FaSave />

                    Enregistrer


                </button>



            </form>


        </div>

    );

}


export default Settings;