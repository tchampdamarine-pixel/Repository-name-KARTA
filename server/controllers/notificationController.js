const db = require("../config/db");


// ======================================
// Récupérer les notifications utilisateur
// ======================================

const getNotifications = (req, res) => {

    const user_id = req.user.id;


    const sql = `

        SELECT
            id,
            user_id,
            message,
            is_read,
            created_at

        FROM notifications

        WHERE user_id = ?

        ORDER BY created_at DESC

    `;


    db.query(

        sql,

        [user_id],

        (err, result) => {

            if (err) {

                console.log(
                    "Erreur récupération notifications :",
                    err
                );

                return res.status(500).json({

                    message:
                        "Erreur récupération notifications",

                    error:
                        err.message

                });

            }


            return res.json(result);

        }

    );

};



// ======================================
// Marquer une notification comme lue
// ======================================

const markAsRead = (req, res) => {

    const id = req.params.id;

    const user_id = req.user.id;


    // ======================================
    // Vérification de l'identifiant
    // ======================================

    if (!id) {

        return res.status(400).json({

            message:
                "Identifiant de notification manquant"

        });

    }


    // ======================================
    // Mise à jour sécurisée
    // ======================================

    const sql = `

        UPDATE notifications

        SET is_read = 1

        WHERE id = ?

        AND user_id = ?

    `;


    db.query(

        sql,

        [
            id,
            user_id
        ],

        (err, result) => {

            if (err) {

                console.log(
                    "Erreur modification notification :",
                    err
                );

                return res.status(500).json({

                    message:
                        "Erreur modification notification",

                    error:
                        err.message

                });

            }


            // ======================================
            // Notification inexistante
            // ou appartenant à un autre utilisateur
            // ======================================

            if (result.affectedRows === 0) {

                return res.status(404).json({

                    message:
                        "Notification introuvable"

                });

            }


            // ======================================
            // Succès
            // ======================================

            return res.json({

                message:
                    "Notification marquée comme lue"

            });

        }

    );

};



// ======================================
// EXPORTS
// ======================================

module.exports = {

    getNotifications,

    markAsRead

};
