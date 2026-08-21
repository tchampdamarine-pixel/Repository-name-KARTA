const db = require("../config/db");

const {
    createNotification
} = require("./notificationService");


// =====================================
// RECHERCHE AUTOMATIQUE DE CORRESPONDANCE
// =====================================

const checkMatch = (document_number, document_type) => {

    console.log("=== RECHERCHE AUTOMATIQUE CORRESPONDANCE ===");

    console.log("Numéro :", document_number);
    console.log("Type :", document_type);


    if (!document_number || !document_type) {

        console.log(
            "Informations insuffisantes pour rechercher une correspondance."
        );

        return;

    }


    // =====================================
    // Rechercher un document perdu
    // correspondant au document retrouvé
    // =====================================

    const lostSql = `

        SELECT

            id,
            user_id

        FROM lost_documents

        WHERE document_number = ?

        AND document_type = ?

        LIMIT 1

    `;


    db.query(

        lostSql,

        [
            document_number,
            document_type
        ],

        (lostError, lostResults) => {

            if (lostError) {

                console.error(
                    "ERREUR RECHERCHE DOCUMENT PERDU :",
                    lostError
                );

                return;

            }


            // =====================================
            // Aucun document perdu correspondant
            // =====================================

            if (lostResults.length === 0) {

                console.log(
                    "Aucun document perdu correspondant trouvé."
                );

                return;

            }


            const lostDocument = lostResults[0];


            // =====================================
            // Rechercher le document retrouvé
            // =====================================

            const foundSql = `

                SELECT

                    id,
                    user_id

                FROM found_documents

                WHERE document_number = ?

                AND document_type = ?

                LIMIT 1

            `;


            db.query(

                foundSql,

                [
                    document_number,
                    document_type
                ],

                (foundError, foundResults) => {

                    if (foundError) {

                        console.error(
                            "ERREUR RECHERCHE DOCUMENT RETROUVE :",
                            foundError
                        );

                        return;

                    }


                    // =====================================
                    // Aucun document retrouvé
                    // =====================================

                    if (foundResults.length === 0) {

                        console.log(
                            "Aucun document retrouvé correspondant trouvé."
                        );

                        return;

                    }


                    const foundDocument =
                        foundResults[0];


                    // =====================================
                    // Vérifier si la correspondance
                    // existe déjà
                    // =====================================

                    const existingSql = `

                        SELECT id

                        FROM matches

                        WHERE lost_document_id = ?

                        AND found_document_id = ?

                        LIMIT 1

                    `;


                    db.query(

                        existingSql,

                        [
                            lostDocument.id,
                            foundDocument.id
                        ],

                        (existingError, existingResults) => {

                            if (existingError) {

                                console.error(
                                    "ERREUR VERIFICATION MATCH :",
                                    existingError
                                );

                                return;

                            }


                            // =====================================
                            // Correspondance déjà existante
                            // =====================================

                            if (existingResults.length > 0) {

                                console.log(
                                    "Correspondance déjà existante. ID :",
                                    existingResults[0].id
                                );

                                return;

                            }


                            // =====================================
                            // Créer la correspondance
                            // =====================================

                            const insertSql = `

                                INSERT INTO matches

                                (
                                    lost_document_id,
                                    found_document_id,
                                    user_id,
                                    status,
                                    verification_status
                                )

                                VALUES (?, ?, ?, ?, ?)

                            `;


                            db.query(

                                insertSql,

                                [
                                    lostDocument.id,
                                    foundDocument.id,
                                    lostDocument.user_id,
                                    "EN_ATTENTE",
                                    "EN_ATTENTE"
                                ],

                                (insertError, result) => {

                                    if (insertError) {

                                        console.error(
                                            "ERREUR CREATION MATCH :",
                                            insertError
                                        );

                                        return;

                                    }


                                    console.log(
                                        "✅ CORRESPONDANCE CRÉÉE. ID :",
                                        result.insertId
                                    );


                                    // =====================================
                                    // Notification du propriétaire
                                    // =====================================

                                    createNotification(

                                        lostDocument.user_id,

                                        "Une correspondance a été trouvée pour votre document perdu."

                                    );


                                    console.log(
                                        "✅ Notification envoyée au propriétaire."
                                    );

                                }

                            );

                        }

                    );

                }

            );

        }

    );

};


// =====================================
// EXPORT
// =====================================

module.exports = checkMatch;