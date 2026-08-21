import { useEffect, useState } from "react";


import {
    FaChartBar,
    FaFileAlt,
    FaBoxOpen,
    FaUsers,
    FaHandshake
} from "react-icons/fa";


import {
    getReports
} from "../services/reportService";


import "../styles/admin.css";



function Reports(){


    const [data,setData] = useState({

        users:0,

        lostDocuments:0,

        foundDocuments:0,

        completedRecoveries:0,

        recoveryRequests:0,

        matches:0

    });



    const [loading,setLoading] = useState(true);





    useEffect(()=>{

        loadReports();

    },[]);






    const loadReports = async()=>{


        try{


            const response = await getReports();


            setData(response.data);



        }catch(error){


            console.log(
                "Erreur chargement rapports",
                error
            );


        }finally{


            setLoading(false);


        }


    };






    if(loading){

        return (

            <h2>
                Chargement des statistiques...
            </h2>

        );

    }





    const recoveryRate =

    data.foundDocuments > 0

    ?

    Math.round(

        (

            data.completedRecoveries /

            data.foundDocuments

        )

        *100

    )

    :

    0;






    const cards = [


        {
            icon:<FaUsers />,
            title:"Utilisateurs inscrits",
            value:data.users
        },


        {
            icon:<FaFileAlt />,
            title:"Documents perdus",
            value:data.lostDocuments
        },


        {
            icon:<FaBoxOpen />,
            title:"Documents retrouvés",
            value:data.foundDocuments
        },


        {
            icon:<FaHandshake />,
            title:"Documents récupérés",
            value:data.completedRecoveries
        }


    ];






    return (

        <div className="admin-dashboard">


            <div className="admin-header">


                <h1>

                    <FaChartBar />

                    Rapports et statistiques

                </h1>


                <p>

                    Analyse de l'activité de la plateforme KRATA.

                </p>


            </div>





            <div className="admin-stats">


                {
                    cards.map((card,index)=>(


                        <div

                            className="admin-card"

                            key={index}

                        >


                            <div className="icon">

                                {card.icon}

                            </div>



                            <h3>

                                {card.title}

                            </h3>



                            <strong>

                                {card.value}

                            </strong>



                        </div>


                    ))

                }


            </div>






            <div className="admin-card">


                <h2>
                    Performance KRATA
                </h2>



                <p>

                    Taux de récupération estimé :

                    <strong>

                        {recoveryRate} %

                    </strong>


                </p>




                <p>

                    La plateforme facilite la reconnexion
                    entre les propriétaires et leurs
                    documents officiels.

                </p>


            </div>



        </div>

    );


}


export default Reports;