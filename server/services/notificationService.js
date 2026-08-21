const db = require("../config/db");

const {
    sendSMS,
    sendWhatsApp
} = require("./messagingService");


// ======================================
// Créer une notification
// ======================================

const createNotification = (user_id, message) => {

    const sql = `

        INSERT INTO notifications
        (
            user_id,
            message,
            is_read
        )

        VALUES (?, ?, 0)

    `;


    db.query(

        sql,

        [
            user_id,
            message
        ],

        (err, result) => {

            if (err) {

                console.error(
                    "Erreur création notification :",
                    err
                );

                return;
            }


            console.log(
                "Notification créée avec succès. ID :",
                result.insertId
            );


            // ======================================
            // Récupérer le numéro du propriétaire
            // ======================================

            const userSql = `

                SELECT telephone

                FROM users

                WHERE id = ?

            `;


            db.query(

                userSql,

                [user_id],

                async (userError, users) => {

                    if (userError) {

                        console.error(
                            "Erreur récupération téléphone :",
                            userError
                        );

                        return;
                    }


                    if (users.length === 0) {

                        console.log(
                            "Utilisateur introuvable."
                        );

                        return;
                    }


                    const telephone =
                        users[0].telephone;


                    if (!telephone) {

                        console.log(
                            "Aucun numéro de téléphone enregistré pour cet utilisateur."
                        );

                        return;
                    }


                    console.log(
                        "Téléphone du propriétaire :",
                        telephone
                    );


                    // ======================================
                    // SMS
                    // ======================================

                    await sendSMS(
                        telephone,
                        message
                    );


                    // ======================================
                    // WhatsApp
                    // ======================================

                    await sendWhatsApp(
                        telephone,
                        message
                    );

                }

            );

        }

    );

};


module.exports = {
    createNotification
};