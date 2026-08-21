const db = require("../config/db");


// =====================================
// Dashboard utilisateur
// =====================================

const getDashboard = (req, res) => {

    // Vérifier que l'utilisateur est connecté
    if (!req.user || !req.user.id) {

        return res.status(401).json({
            message: "Utilisateur non authentifié"
        });

    }


    const userId = req.user.id;


    // =====================================
    // Récupération des statistiques
    // =====================================

    const sql = `

        SELECT

            (
                SELECT COUNT(*)
                FROM lost_documents
                WHERE user_id = ?
            ) AS lostDocuments,

            (
                SELECT COUNT(*)
                FROM found_documents
                WHERE user_id = ?
            ) AS foundDocuments,

            (
                SELECT COUNT(*)
                FROM matches
                WHERE lost_document_id IN (
                    SELECT id
                    FROM lost_documents
                    WHERE user_id = ?
                )
                OR found_document_id IN (
                    SELECT id
                    FROM found_documents
                    WHERE user_id = ?
                )
            ) AS matches,

            (
                SELECT COUNT(*)
                FROM notifications
                WHERE user_id = ?
            ) AS notifications

    `;


    db.query(
        sql,
        [
            userId,
            userId,
            userId,
            userId,
            userId
        ],
        (err, result) => {

            if (err) {

                console.error(
                    "ERREUR DASHBOARD UTILISATEUR :",
                    err.message
                );

                return res.status(500).json({

                    message: "Erreur récupération dashboard",

                    error: err.message

                });

            }


            return res.status(200).json({

                lostDocuments:
                    result[0].lostDocuments || 0,

                foundDocuments:
                    result[0].foundDocuments || 0,

                matches:
                    result[0].matches || 0,

                notifications:
                    result[0].notifications || 0

            });

        }
    );

};


module.exports = {

    getDashboard

};