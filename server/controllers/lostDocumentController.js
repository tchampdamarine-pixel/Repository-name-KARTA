const db = require("../config/db");
const checkMatch = require("../services/matchService");


// Ajouter une déclaration de document perdu
const createLostDocument = (req, res) => {

    console.log("=== DEBUT CREATION DOCUMENT PERDU ===");
    console.log("BODY RECU :", req.body);
    console.log("USER RECU :", req.user);


    const {
        document_type,
        document_number,
        loss_place,
        loss_date,
        description

    } = req.body;



    if (!req.user) {

        return res.status(401).json({

            message: "Utilisateur non connecté"

        });

    }



    const user_id = req.user.id;



    const sql = `

        INSERT INTO lost_documents
        (
            user_id,
            document_type,
            document_number,
            loss_place,
            loss_date,
            description
        )

        VALUES (?, ?, ?, ?, ?, ?)

    `;



    db.query(

        sql,

        [
            user_id,
            document_type,
            document_number,
            loss_place,
            loss_date,
            description
        ],


        (err, result) => {


            if (err) {

                console.log(
                    "ERREUR MYSQL COMPLETE :",
                    err
                );


                return res.status(500).json({

                    message:
                    "Erreur lors de l'enregistrement",

                    error:
                    err.message

                });

            }



            checkMatch(
                document_number,
                document_type
            );



            return res.status(201).json({

                message:
                "Document perdu enregistré avec succès",

                id:
                result.insertId

            });


        }

    );


};








// Récupérer les documents perdus de l'utilisateur connecté

const getLostDocuments = (req, res) => {



    if (!req.user) {


        return res.status(401).json({

            message:
            "Utilisateur non connecté"

        });


    }




    const user_id = req.user.id;




    const sql = `

        SELECT *

        FROM lost_documents

        WHERE user_id = ?

        ORDER BY created_at DESC

    `;






    db.query(

        sql,

        [user_id],


        (err, results) => {



            if (err) {


                console.log(
                    "ERREUR MYSQL COMPLETE :",
                    err
                );



                return res.status(500).json({

                    message:
                    "Erreur lors de la récupération des documents",

                    error:
                    err.message

                });


            }





            return res.status(200).json(results);



        }

    );

};







module.exports = {

    createLostDocument,

    getLostDocuments

};