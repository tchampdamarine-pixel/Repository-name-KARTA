const db = require("../config/db");
const checkMatch = require("../services/matchService");


// ======================================
// Ajouter un document retrouvé
// ======================================

const createFoundDocument = (req, res) => {

    const {
        document_type,
        document_number,
        place_found,
        date_found
    } = req.body;


    // ======================================
    // Vérification utilisateur
    // ======================================

    if (!req.user || !req.user.id) {

        return res.status(401).json({
            message: "Utilisateur non authentifié."
        });

    }


    const finder_id = req.user.id;


    // ======================================
    // Vérification des champs obligatoires
    // ======================================

    if (
        !document_type ||
        !document_number ||
        !place_found ||
        !date_found
    ) {

        return res.status(400).json({
            message: "Tous les champs sont obligatoires."
        });

    }


    // ======================================
    // Vérifier si le document existe déjà
    // ======================================

    const checkSql = `

        SELECT id

        FROM found_documents

        WHERE document_number = ?
        AND document_type = ?

    `;


    db.query(

        checkSql,

        [
            document_number,
            document_type
        ],

        (err, results) => {

            if (err) {

                console.error(
                    "ERREUR VERIFICATION DOCUMENT :",
                    err
                );

                return res.status(500).json({

                    message:
                        "Erreur lors de la vérification du document."

                });

            }


            // ======================================
            // Document déjà déclaré
            // ======================================

            if (results.length > 0) {

                return res.status(400).json({

                    message:
                        "Ce document a déjà été déclaré comme retrouvé."

                });

            }


            // ======================================
            // Enregistrer le document retrouvé
            // ======================================

            const insertSql = `

                INSERT INTO found_documents
                (
                    user_id,
                    document_type,
                    document_number,
                    place_found,
                    date_found
                )

                VALUES (?, ?, ?, ?, ?)

            `;


            db.query(

                insertSql,

                [
                    finder_id,
                    document_type,
                    document_number,
                    place_found,
                    date_found
                ],

                (error, result) => {

                    if (error) {

                        console.error(
                            "ERREUR ENREGISTREMENT DOCUMENT RETROUVE :",
                            error
                        );

                        return res.status(500).json({

                            message:
                                "Erreur lors de l'enregistrement du document retrouvé."

                        });

                    }


                    console.log(
                        "Document retrouvé enregistré. ID :",
                        result.insertId
                    );


                    // ======================================
                    // RECHERCHE AUTOMATIQUE DE CORRESPONDANCE
                    // ======================================

                    checkMatch(
                        document_number,
                        document_type
                    );


                    // ======================================
                    // Réponse au client
                    // ======================================

                    return res.status(201).json({

                        success: true,

                        message:
                            "Document retrouvé enregistré avec succès.",

                        id:
                            result.insertId

                    });

                }

            );

        }

    );

};


// ======================================
// Récupérer tous les documents retrouvés
// ======================================

const getFoundDocuments = (req, res) => {

    const sql = `

        SELECT *

        FROM found_documents

        ORDER BY created_at DESC

    `;


    db.query(

        sql,

        (err, results) => {

            if (err) {

                console.error(
                    "ERREUR RECUPERATION DOCUMENTS RETROUVES :",
                    err
                );

                return res.status(500).json({

                    message:
                        "Erreur lors de la récupération des documents."

                });

            }


            return res.status(200).json(results);

        }

    );

};


// ======================================
// Exportations
// ======================================

module.exports = {

    createFoundDocument,
    getFoundDocuments

};