import { useEffect, useState } from "react";

import {
    FaMapMarkerAlt,
    FaBuilding,
    FaCheckCircle
} from "react-icons/fa";


import {
    getHandoverPoints
} from "../services/handoverPointService";


import "../styles/document.css";

import "../styles/handover.css";

function HandoverPoints() {


    const [points,setPoints] = useState([]);

    const [selectedPoint,setSelectedPoint] = useState(null);

    const [loading,setLoading] = useState(true);





    useEffect(()=>{


        loadPoints();


    },[]);







    const loadPoints = async()=>{


        try{


            const response =
            await getHandoverPoints();



            setPoints(response.data);



        }catch(error){


            console.log(

                "Erreur chargement points de remise",

                error

            );


        }finally{


            setLoading(false);


        }


    };







    const choosePoint = (point)=>{


        setSelectedPoint(point);


    };







    if(loading){


        return (

            <h2>

                Chargement des points de remise...

            </h2>

        );


    }







    return (

        <div className="document-container">



            <div className="document-header">


                <h1>

                    <FaMapMarkerAlt />

                    Points de remise sécurisés

                </h1>



                <p>

                    Choisissez un lieu neutre pour récupérer
                    votre document en toute sécurité.

                </p>


            </div>








            <div className="points-list">


            {


            points.length === 0 ?


            (

                <div className="message">

                    Aucun point de remise disponible.

                </div>

            )


            :


            (

                points.map((point)=>(


                    <div

                    key={point.id}

                    className="point-card"

                    >



                        <h2>

                            <FaBuilding />

                            {point.name}

                        </h2>





                        <p>

                            <strong>

                                Adresse :

                            </strong>

                            {" "}

                            {point.address}

                        </p>





                        <p>

                            <FaMapMarkerAlt />

                            {" "}

                            {point.phone || "Contact non disponible"}

                        </p>





                        <button

                        onClick={()=>choosePoint(point)}

                        >

                            <FaCheckCircle />

                            Choisir ce point


                        </button>





                    </div>


                ))

            )


            }



            </div>









            {


            selectedPoint &&


            (

                <div className="message">


                    <h3>

                        Point sélectionné

                    </h3>



                    <p>

                        {selectedPoint.name}

                    </p>



                    <p>

                        Adresse :

                        {" "}

                        {selectedPoint.address}

                    </p>



                    <p>

                        Rendez-vous sécurisé organisé.

                    </p>


                </div>


            )


            }



        </div>

    );

}



export default HandoverPoints;