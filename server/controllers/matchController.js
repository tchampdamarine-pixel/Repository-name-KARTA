const db = require("../config/db");

const {
    createNotification
} = require("../services/notificationService");


// =====================================
// VÉRIFIER UNE CORRESPONDANCE
// =====================================

exports.checkMatch = (req, res) => {

    const {
        document_number,
        document_type
    } = req.body;


    // Vérifier authentification
    if (!req.user || !req.user.id) {

        return res.status(401).json({
            message: "Utilisateur non authentifié"
        });

    }


    // Vérifier données
    if (!document_number || !document_type) {

        return res.status(400).json({
            message:
                "Le numéro et le type du document sont obligatoires"
        });

    }


    const userId = req.user.id;


    // Rechercher le document perdu + retrouvé
    const query = `

        SELECT

            lost_documents.id AS lost_id,

            found_documents.id AS found_id

        FROM lost_documents

        INNER JOIN found_documents

            ON lost_documents.document_number =
               found_documents.document_number

            AND lost_documents.document_type =
                found_documents.document_type

        WHERE lost_documents.document_number = ?

        AND lost_documents.document_type = ?

        AND lost_documents.user_id = ?

        LIMIT 1

    `;


    db.query(

        query,

        [
            document_number,
            document_type,
            userId
        ],

        (err, results) => {

            if (err) {

                console.log(
                    "Erreur recherche correspondance :",
                    err
                );

                return res.status(500).json({
                    message: "Erreur serveur",
                    error: err.message
                });

            }


            // Aucune correspondance
            if (results.length === 0) {

                return res.status(404).json({
                    message:
                        "Aucune correspondance trouvée"
                });

            }


            const match = results[0];


            // Vérifier si la correspondance existe déjà
            const checkMatchSql = `

                SELECT id

                FROM matches

                WHERE lost_document_id = ?

                AND found_document_id = ?

                AND user_id = ?

                LIMIT 1

            `;


            db.query(

                checkMatchSql,

                [
                    match.lost_id,
                    match.found_id,
                    userId
                ],

                (checkError, existing) => {

                    if (checkError) {

                        console.log(
                            "Erreur vérification correspondance :",
                            checkError
                        );

                        return res.status(500).json({

                            message:
                                "Erreur vérification correspondance",

                            error:
                                checkError.message

                        });

                    }


                    // Correspondance déjà existante
                    if (existing.length > 0) {

                        return res.json({

                            message:
                                "Correspondance déjà existante",

                            match_id:
                                existing[0].id

                        });

                    }


                    // Créer la correspondance
                    const insertMatch = `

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

                        insertMatch,

                        [
                            match.lost_id,
                            match.found_id,
                            userId,
                            "EN_ATTENTE",
                            "EN_ATTENTE"
                        ],

                        (error, result) => {

                            if (error) {

                                console.log(
                                    "Erreur création correspondance :",
                                    error
                                );

                                return res.status(500).json({

                                    message:
                                        "Erreur création correspondance",

                                    error:
                                        error.message

                                });

                            }


                            // Notification
                            createNotification(

                                userId,

                                "Une correspondance a été trouvée pour votre document."

                            );


                            return res.status(201).json({

                                message:
                                    "Correspondance trouvée",

                                match_id:
                                    result.insertId

                            });

                        }

                    );

                }

            );

        }

    );

};



// =====================================
// CORRESPONDANCES UTILISATEUR
// =====================================

exports.getUserMatches = (req, res) => {

    const userId = req.user.id;


    const query = `

        SELECT

            matches.id,

            matches.status,

            matches.verification_status,

            matches.created_at,

            lost_documents.document_type
                AS lost_type,

            lost_documents.document_number
                AS lost_number,

            found_documents.document_type
                AS found_type,

            found_documents.document_number
                AS found_number

        FROM matches

        INNER JOIN lost_documents

            ON matches.lost_document_id =
               lost_documents.id

        INNER JOIN found_documents

            ON matches.found_document_id =
               found_documents.id

        WHERE matches.user_id = ?

        ORDER BY matches.created_at DESC

    `;


    db.query(

        query,

        [userId],

        (err, results) => {

            if (err) {

                console.log(
                    "Erreur récupération correspondances :",
                    err
                );

                return res.status(500).json({

                    message:
                        "Erreur récupération correspondances",

                    error:
                        err.message

                });

            }


            return res.status(200).json(results);

        }

    );

};



// =====================================
// TOUTES LES CORRESPONDANCES ADMIN
// =====================================

exports.getAllMatches = (req, res) => {

    const query = `

        SELECT

            matches.id,

            matches.status,

            matches.verification_status,

            matches.created_at,

            lost_documents.document_type
                AS lost_type,

            lost_documents.document_number
                AS lost_number,

            found_documents.document_type
                AS found_type,

            found_documents.document_number
                AS found_number,

            users.nom,

            users.prenom,

            users.email

        FROM matches

        INNER JOIN lost_documents

            ON matches.lost_document_id =
               lost_documents.id

        INNER JOIN found_documents

            ON matches.found_document_id =
               found_documents.id

        INNER JOIN users

            ON matches.user_id =
               users.id

        ORDER BY matches.created_at DESC

    `;


    db.query(

        query,

        (err, results) => {

            if (err) {

                console.log(
                    "Erreur récupération correspondances admin :",
                    err
                );

                return res.status(500).json({

                    message:
                        "Erreur récupération correspondances",

                    error:
                        err.message

                });

            }


            return res.status(200).json(results);

        }

    );

};



// =====================================
// VALIDER UNE CORRESPONDANCE - ADMIN
// =====================================

exports.verifyMatch = (req, res) => {

    const { id } = req.params;

    const adminId = req.user.id;


    if (!id) {

        return res.status(400).json({

            message:
                "ID de la correspondance obligatoire"

        });

    }


    const sql = `

        UPDATE matches

        SET

            verification_status = 'VALIDEE',

            verified_at = NOW(),

            verified_by = ?

        WHERE id = ?

        AND verification_status = 'EN_ATTENTE'

    `;


    db.query(

        sql,

        [adminId, id],

        (err, result) => {

            if (err) {

                console.log(
                    "Erreur validation correspondance :",
                    err
                );

                return res.status(500).json({

                    message:
                        "Erreur lors de la validation de la correspondance",

                    error:
                        err.message

                });

            }


            if (result.affectedRows === 0) {

                return res.status(400).json({

                    message:
                        "Correspondance introuvable ou déjà vérifiée"

                });

            }


            const userSql = `

                SELECT user_id

                FROM matches

                WHERE id = ?

                LIMIT 1

            `;


            db.query(

                userSql,

                [id],

                (userError, userResult) => {

                    if (!userError && userResult.length > 0) {

                        createNotification(

                            userResult[0].user_id,

                            "Votre correspondance a été vérifiée et validée par KARTA."

                        );

                    }


                    return res.json({

                        message:
                            "Correspondance validée avec succès",

                        match_id:
                            id

                    });

                }

            );

        }

    );

};



// =====================================
// REFUSER UNE CORRESPONDANCE - ADMIN
// =====================================

exports.rejectMatch = (req, res) => {

    const { id } = req.params;

    const adminId = req.user.id;


    if (!id) {

        return res.status(400).json({

            message:
                "ID de la correspondance obligatoire"

        });

    }


    const sql = `

        UPDATE matches

        SET

            verification_status = 'REFUSEE',

            verified_at = NOW(),

            verified_by = ?

        WHERE id = ?

        AND verification_status = 'EN_ATTENTE'

    `;


    db.query(

        sql,

        [adminId, id],

        (err, result) => {

            if (err) {

                console.log(
                    "Erreur refus correspondance :",
                    err
                );

                return res.status(500).json({

                    message:
                        "Erreur lors du refus de la correspondance",

                    error:
                        err.message

                });

            }


            if (result.affectedRows === 0) {

                return res.status(400).json({

                    message:
                        "Correspondance introuvable ou déjà vérifiée"

                });

            }


            const userSql = `

                SELECT user_id

                FROM matches

                WHERE id = ?

                LIMIT 1

            `;


            db.query(

                userSql,

                [id],

                (userError, userResult) => {

                    if (!userError && userResult.length > 0) {

                        createNotification(

                            userResult[0].user_id,

                            "Votre correspondance a été refusée après vérification par KARTA."

                        );

                    }


                    return res.json({

                        message:
                            "Correspondance refusée",

                        match_id:
                            id

                    });

                }

            );

        }

    );

};