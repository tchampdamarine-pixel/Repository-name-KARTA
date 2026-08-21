const db = require("../config/db");


// ======================================
// Créer une demande de récupération
// ======================================

const createRecoveryRequest = (req, res) => {

    const {
        match_id,
        recovery_date,
        recovery_time,
        handover_point_id
    } = req.body;

    const user_id = req.user.id;


    // ======================================
    // Vérification des données
    // ======================================

    if (
        !match_id ||
        !recovery_date ||
        !recovery_time ||
        !handover_point_id
    ) {

        return res.status(400).json({

            message:
                "Toutes les informations de récupération sont obligatoires"

        });

    }


    // ======================================
    // Récupérer le match
    // ET vérifier qu'il appartient
    // à l'utilisateur connecté
    // ======================================

    const matchSql = `

        SELECT
            id,
            lost_document_id,
            found_document_id,
            user_id,
            status,
            verification_status

        FROM matches

        WHERE id = ?
        AND user_id = ?

        LIMIT 1

    `;


    db.query(

        matchSql,

        [match_id, user_id],

        (err, matchResult) => {

            if (err) {

                console.log(
                    "Erreur récupération match :",
                    err
                );

                return res.status(500).json({

                    message:
                        "Erreur lors de la récupération de la correspondance",

                    error:
                        err.message

                });

            }


            // ======================================
            // Match inexistant ou appartenant
            // à un autre utilisateur
            // ======================================

            if (matchResult.length === 0) {

                return res.status(404).json({

                    message:
                        "Correspondance introuvable ou non autorisée"

                });

            }


            const match = matchResult[0];


            // ======================================
            // Vérifier le statut du match
            // ======================================

            if (match.status === "TERMINE") {

                return res.status(400).json({

                    message:
                        "Cette correspondance a déjà été récupérée"

                });

            }


            // ======================================
            // Document retrouvé
            // ======================================

            const document_id =
                match.found_document_id;


            console.log(
                "Match utilisé :",
                match
            );


            console.log(
                "Document retrouvé utilisé :",
                document_id
            );


            // ======================================
            // Vérifier le document retrouvé
            // ======================================

            const documentSql = `

                SELECT id

                FROM found_documents

                WHERE id = ?

                LIMIT 1

            `;


            db.query(

                documentSql,

                [document_id],

                (documentError, documentResult) => {

                    if (documentError) {

                        console.log(
                            "Erreur vérification document :",
                            documentError
                        );

                        return res.status(500).json({

                            message:
                                "Erreur lors de la vérification du document",

                            error:
                                documentError.message

                        });

                    }


                    if (documentResult.length === 0) {

                        return res.status(404).json({

                            message:
                                "Le document retrouvé associé à cette correspondance n'existe pas",

                            document_id

                        });

                    }


                    // ======================================
                    // Vérifier qu'il n'existe pas déjà
                    // une demande pour ce match
                    // ======================================

                    const existingRequestSql = `

                        SELECT id, status

                        FROM recovery_requests

                        WHERE match_id = ?

                        ORDER BY id DESC

                        LIMIT 1

                    `;


                    db.query(

                        existingRequestSql,

                        [match_id],

                        (existingError, existingResult) => {

                            if (existingError) {

                                console.log(
                                    "Erreur vérification demande existante :",
                                    existingError
                                );

                                return res.status(500).json({

                                    message:
                                        "Erreur lors de la vérification de la demande",

                                    error:
                                        existingError.message

                                });

                            }


                            if (existingResult.length > 0) {

                                const existingRequest =
                                    existingResult[0];


                                if (
                                    existingRequest.status === "En attente" ||
                                    existingRequest.status === "Acceptée"
                                ) {

                                    return res.status(400).json({

                                        message:
                                            "Une demande de récupération existe déjà pour cette correspondance",

                                        recovery_id:
                                            existingRequest.id,

                                        status:
                                            existingRequest.status

                                    });

                                }

                            }


                            // ======================================
                            // Vérifier le point de remise
                            // ======================================

                            const handoverSql = `

                                SELECT id

                                FROM handover_points

                                WHERE id = ?

                                LIMIT 1

                            `;


                            db.query(

                                handoverSql,

                                [handover_point_id],

                                (handoverError, handoverResult) => {

                                    if (handoverError) {

                                        console.log(
                                            "Erreur vérification point de remise :",
                                            handoverError
                                        );

                                        return res.status(500).json({

                                            message:
                                                "Erreur lors de la vérification du point de remise",

                                            error:
                                                handoverError.message

                                        });

                                    }


                                    if (
                                        handoverResult.length === 0
                                    ) {

                                        return res.status(404).json({

                                            message:
                                                "Le point de remise sélectionné n'existe pas"

                                        });

                                    }


                                    // ======================================
                                    // Génération du code
                                    // ======================================

                                    const validation_code =
                                        "KR-" +
                                        Math.floor(
                                            100000 +
                                            Math.random() * 900000
                                        );


                                    // ======================================
                                    // Création de la demande
                                    // ======================================

                                    const sql = `

                                        INSERT INTO recovery_requests

                                        (
                                            document_id,
                                            user_id,
                                            match_id,
                                            recovery_date,
                                            recovery_time,
                                            validation_code,
                                            handover_point_id,
                                            status
                                        )

                                        VALUES (?, ?, ?, ?, ?, ?, ?, 'En attente')

                                    `;


                                    db.query(

                                        sql,

                                        [
                                            document_id,
                                            user_id,
                                            match_id,
                                            recovery_date,
                                            recovery_time,
                                            validation_code,
                                            handover_point_id
                                        ],

                                        (insertError, result) => {

                                            if (insertError) {

                                                console.log(
                                                    "Erreur SQL création demande :",
                                                    insertError
                                                );

                                                return res.status(500).json({

                                                    message:
                                                        "Erreur création demande",

                                                    error:
                                                        insertError.message

                                                });

                                            }


                                            // ======================================
                                            // Notification
                                            // ======================================

                                            const notificationSql = `

                                                INSERT INTO notifications

                                                (
                                                    user_id,
                                                    message,
                                                    is_read
                                                )

                                                VALUES (?, ?, 0)

                                            `;


                                            db.query(

                                                notificationSql,

                                                [
                                                    user_id,

                                                    "Votre demande de récupération a été enregistrée."
                                                ],

                                                (notificationError) => {

                                                    if (notificationError) {

                                                        console.log(
                                                            "Erreur notification :",
                                                            notificationError
                                                        );

                                                    }


                                                    // ======================================
                                                    // Réponse
                                                    // ======================================

                                                    return res.status(201).json({

                                                        message:
                                                            "Demande de récupération créée avec succès",

                                                        recovery_id:
                                                            result.insertId,

                                                        validation_code

                                                    });

                                                }

                                            );

                                        }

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


// ======================================
// Voir les demandes de récupération
// ======================================

const getRecoveryRequests = (req, res) => {

    const user_id = req.user.id;


    const sql = `

        SELECT

            recovery_requests.*,

            matches.status AS match_status,

            handover_points.name AS handover_point_name,

            handover_points.address AS handover_point_address

        FROM recovery_requests

        LEFT JOIN matches

            ON recovery_requests.match_id = matches.id

        LEFT JOIN handover_points

            ON recovery_requests.handover_point_id =
               handover_points.id

        WHERE recovery_requests.user_id = ?

        ORDER BY recovery_requests.id DESC

    `;


    db.query(

        sql,

        [user_id],

        (err, result) => {

            if (err) {

                console.log(
                    "Erreur récupération demandes :",
                    err
                );

                return res.status(500).json({

                    message:
                        "Erreur récupération demandes",

                    error:
                        err.message

                });

            }


            return res.json(result);

        }

    );

};


// ======================================
// Valider une récupération
// ======================================

const validateRecovery = (req, res) => {

    const {
        code
    } = req.body;


    // ======================================
    // Vérification du code
    // ======================================

    if (!code) {

        return res.status(400).json({

            message:
                "Le code de validation est obligatoire"

        });

    }


    const cleanCode =
        code.trim().toUpperCase();


    // ======================================
    // Rechercher la demande
    // ======================================

    const checkSql = `

        SELECT *

        FROM recovery_requests

        WHERE validation_code = ?

        AND status = 'En attente'

        LIMIT 1

    `;


    db.query(

        checkSql,

        [cleanCode],

        (err, result) => {

            if (err) {

                console.log(
                    "Erreur vérification récupération :",
                    err
                );

                return res.status(500).json({

                    message:
                        "Erreur lors de la vérification",

                    error:
                        err.message

                });

            }


            // ======================================
            // Code invalide
            // ======================================

            if (result.length === 0) {

                return res.status(400).json({

                    message:
                        "Code de validation invalide ou déjà utilisé"

                });

            }


            const recovery =
                result[0];


            // ======================================
            // Accepter la demande
            // ======================================

            const updateRecovery = `

                UPDATE recovery_requests

                SET status = 'Acceptée'

                WHERE id = ?

            `;


            db.query(

                updateRecovery,

                [recovery.id],

                (updateError) => {

                    if (updateError) {

                        console.log(
                            "Erreur validation demande :",
                            updateError
                        );

                        return res.status(500).json({

                            message:
                                "Erreur lors de la validation",

                            error:
                                updateError.message

                        });

                    }


                    // ======================================
                    // Terminer le match
                    // ======================================

                    const updateMatch = `

                        UPDATE matches

                        SET status = 'TERMINE'

                        WHERE id = ?

                    `;


                    db.query(

                        updateMatch,

                        [recovery.match_id],

                        (matchError) => {

                            if (matchError) {

                                console.log(
                                    "Erreur mise à jour match :",
                                    matchError
                                );

                            }


                            // ======================================
                            // Notification
                            // ======================================

                            const notificationSql = `

                                INSERT INTO notifications

                                (
                                    user_id,
                                    message,
                                    is_read
                                )

                                VALUES (?, ?, 0)

                            `;


                            db.query(

                                notificationSql,

                                [
                                    recovery.user_id,

                                    "Votre document a été récupéré avec succès."
                                ],

                                (notificationError) => {

                                    if (notificationError) {

                                        console.log(
                                            "Erreur notification :",
                                            notificationError
                                        );

                                    }


                                    // ======================================
                                    // Réponse finale
                                    // ======================================

                                    return res.json({

                                        message:
                                            "Remise confirmée avec succès",

                                        recovery_id:
                                            recovery.id,

                                        validation_code:
                                            cleanCode

                                    });

                                }

                            );

                        }

                    );

                }

            );

        }

    );

};


// ======================================
// EXPORTS
// ======================================

module.exports = {

    createRecoveryRequest,

    getRecoveryRequests,

    validateRecovery

};