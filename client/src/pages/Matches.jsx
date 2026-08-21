import { useEffect, useState } from "react";

import {
    FaCheckCircle,
    FaFileAlt,
    FaUserCheck
} from "react-icons/fa";

import {
    getAllMatches
} from "../services/matchService";

import "../styles/admin.css";


function Matches(){


    const [matches,setMatches] = useState([]);

    const [loading,setLoading] = useState(true);



    useEffect(()=>{

        loadMatches();

    },[]);





    const loadMatches = async()=>{


        try{


            const response = await getAllMatches();


            setMatches(response.data);



        }catch(error){


            console.log(

                "Erreur chargement correspondances",

                error

            );


        }finally{


            setLoading(false);


        }


    };





    if(loading){

        return (

            <h2>
                Chargement des correspondances...
            </h2>

        );

    }





    return (

        <div className="admin-dashboard">


            <div className="admin-header">


                <h1>

                    <FaCheckCircle />

                    Correspondances

                </h1>


                <p>

                    Gestion des documents perdus et retrouvés.

                </p>


            </div>





            <div className="matches-list">


            {

                matches.length === 0 ?

                (

                    <div className="admin-card">

                        Aucune correspondance trouvée.

                    </div>

                )

                :

                (

                    matches.map((match)=>(


                        <div

                        className="admin-card"

                        key={match.id}

                        >


                            <h2>

                                <FaFileAlt />

                                {match.lost_type}

                            </h2>



                            <p>

                                <strong>
                                    Document perdu :
                                </strong>

                                {match.lost_number}

                            </p>




                            <p>

                                <strong>
                                    Document retrouvé :
                                </strong>

                                {match.found_number}

                            </p>





                            <p>

                                <FaUserCheck />

                                Propriétaire :

                                {" "}

                                {match.nom}

                                {" "}

                                {match.prenom}

                            </p>



                            <p>

                                {match.email}

                            </p>




                        </div>


                    ))

                )


            }


            </div>



        </div>

    );

}



export default Matches;