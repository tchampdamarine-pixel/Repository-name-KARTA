const db = require("../config/db");


// Obtenir les statistiques générales

const getReports = (req,res)=>{


    const queries = {

        users:
        "SELECT COUNT(*) AS total FROM users",


        lostDocuments:
        "SELECT COUNT(*) AS total FROM lost_documents",


        foundDocuments:
        "SELECT COUNT(*) AS total FROM found_documents",


        matches:
        "SELECT COUNT(*) AS total FROM matches",


        recoveryRequests:
        "SELECT COUNT(*) AS total FROM recovery_requests",


        completedRecoveries:
        `
        SELECT COUNT(*) AS total
        FROM recovery_requests
        WHERE status='TERMINE'
        `

    };



    const result = {};

    const keys = Object.keys(queries);



    let completed = 0;



    keys.forEach((key)=>{


        db.query(

            queries[key],

            (err,data)=>{


                if(err){

                    return res.status(500).json({

                        message:"Erreur statistiques",

                        error:err

                    });

                }



                result[key] = data[0].total;


                completed++;



                if(completed === keys.length){

                    res.json(result);

                }


            }

        );


    });



};



module.exports = {

    getReports

};