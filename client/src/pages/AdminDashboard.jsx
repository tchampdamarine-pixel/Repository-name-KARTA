import { useEffect, useState } from "react";


import {
    FaUsers,
    FaFileAlt,
    FaBoxOpen,
    FaHandshake,
    FaMapMarkerAlt,
    FaBell
} from "react-icons/fa";


import {
    getAdminStats,
    getRecentDocuments
} from "../services/adminDashboardService";


import "../styles/admin.css";




function AdminDashboard(){


    const [stats,setStats] = useState({

        users:0,

        lostDocuments:0,

        foundDocuments:0,

        matches:0,

        points:0,

        notifications:0,

        recoveries:0

    });



    const [documents,setDocuments] = useState([]);



    const [loading,setLoading] = useState(true);





    useEffect(()=>{


        const loadDashboard = async()=>{


            try{


                const statsResponse = await getAdminStats(); 
                
                console.log("STATS ADMIN :", statsResponse.data);

                const documentsResponse = await getRecentDocuments();

                setStats(statsResponse.data);



                setDocuments(documentsResponse.data);



            }catch(error){


                console.log(
                    "Erreur chargement dashboard admin",
                    error
                );


            }finally{


                setLoading(false);


            }


        };



        loadDashboard();



    },[]);






    if(loading){


        return (

            <h2>
                Chargement du tableau de bord...
            </h2>

        );


    }





    return (

        <div className="admin-dashboard">



            <div className="admin-header">


                <h1>
                    Tableau de bord administrateur
                </h1>


                <p>
                    Gestion et supervision de la plateforme KRATA.
                </p>


            </div>






            <div className="admin-cards">



                <div className="admin-card">

                    <FaUsers />

                    <div>

                        <h3>
                            Utilisateurs
                        </h3>

                        <strong>
                            {stats.users}
                        </strong>

                    </div>

                </div>





                <div className="admin-card">

                    <FaFileAlt />

                    <div>

                        <h3>
                            Documents perdus
                        </h3>

                        <strong>
                            {stats.lostDocuments}
                        </strong>

                    </div>

                </div>





                <div className="admin-card">

                    <FaBoxOpen />

                    <div>

                        <h3>
                            Documents retrouvés
                        </h3>

                        <strong>
                            {stats.foundDocuments}
                        </strong>

                    </div>

                </div>





                <div className="admin-card">

                    <FaHandshake />

                    <div>

                        <h3>
                            Correspondances
                        </h3>

                        <strong>
                            {stats.matches}
                        </strong>

                    </div>

                </div>





                <div className="admin-card">

                    <FaMapMarkerAlt />

                    <div>

                        <h3>
                            Points neutres
                        </h3>

                        <strong>
                            {stats.points}
                        </strong>

                    </div>

                </div>





                <div className="admin-card">

                    <FaBell />

                    <div>

                        <h3>
                            Notifications
                        </h3>

                        <strong>
                            {stats.notifications}
                        </strong>

                    </div>

                </div>



            </div>







            <div className="recent-documents">


                <h2>
                    Derniers documents signalés
                </h2>




                <table>


                    <thead>

                        <tr>

                            <th>
                                Type
                            </th>

                            <th>
                                Document
                            </th>

                            <th>
                                Numéro
                            </th>

                            <th>
                                Lieu
                            </th>

                            <th>
                                Date
                            </th>

                        </tr>


                    </thead>




                    <tbody>


                        {
                            documents.length > 0 ?

                            documents.map((doc)=>(


                                <tr key={`${doc.type}-${doc.id}`}>


                                    <td>
                                        {doc.type}
                                    </td>


                                    <td>
                                        {doc.type_document}
                                    </td>


                                    <td>
                                        {doc.numero_document}
                                    </td>


                                    <td>
                                        {doc.lieu}
                                    </td>


                                    <td>
                                        {
                                            new Date(doc.created_at)
                                            .toLocaleDateString()
                                        }
                                    </td>


                                </tr>


                            ))

                            :

                            <tr>

                                <td colSpan="5">

                                    Aucun document enregistré

                                </td>

                            </tr>

                        }


                    </tbody>


                </table>


            </div>





        </div>

    );


}



export default AdminDashboard;