const db = require("../config/db");


// =====================================
// RECHERCHER UN DOCUMENT
// =====================================

const searchDocument = (req, res) => {

    const { type, number } = req.query;


    // Le numéro est obligatoire
    if (!number) {

        return res.status(400).json({
            message: "Le numéro du document est obligatoire"
        });

    }


    // =====================================
    // Recherche sans type
    // =====================================

    if (!type) {

        const sql = `

            SELECT
                f.id,
                f.document_type,
                f.document_number,
                f.place_found,
                f.date_found,
                f.photo,
                f.status,

                u.telephone,

                m.id AS match_id,
                m.status AS match_status

            FROM found_documents f

            JOIN users u
                ON f.user_id = u.id

            LEFT JOIN matches m
                ON m.found_document_id = f.id

            WHERE f.document_number = ?

            ORDER BY m.id DESC

            LIMIT 1

        `;


        db.query(
            sql,
            [number],
            (err, result) => {

                if (err) {

                    console.log(
                        "Erreur SQL recherche :",
                        err
                    );

                    return res.status(500).json({

                        message: "Erreur lors de la recherche",

                        error: err.message

                    });

                }


                if (result.length === 0) {

                    return res.json({

                        found: false,

                        message:
                            "Aucune pièce correspondante trouvée"

                    });

                }


                return res.json({

                    found: true,

                    message:
                        "Une pièce correspondant à votre recherche a été retrouvée",

                    document: result[0]

                });

            }
        );

        return;
    }


    // =====================================
    // Recherche avec type
    // =====================================

    const sql = `

        SELECT
            f.id,
            f.document_type,
            f.document_number,
            f.place_found,
            f.date_found,
            f.photo,
            f.status,

            u.telephone,

            m.id AS match_id,
            m.status AS match_status

        FROM found_documents f

        JOIN users u
            ON f.user_id = u.id

        LEFT JOIN matches m
            ON m.found_document_id = f.id

        WHERE
            f.document_number = ?
            AND f.document_type = ?

        ORDER BY m.id DESC

        LIMIT 1

    `;


    db.query(

        sql,

        [
            number,
            type
        ],

        (err, result) => {

            if (err) {

                console.log(
                    "Erreur SQL recherche :",
                    err
                );

                return res.status(500).json({

                    message: "Erreur lors de la recherche",

                    error: err.message

                });

            }


            if (result.length === 0) {

                return res.json({

                    found: false,

                    message:
                        "Aucune pièce correspondante trouvée"

                });

            }


            res.json({

                found: true,

                message:
                    "Une pièce correspondant à votre recherche a été retrouvée",

                document: result[0]

            });

        }

    );

};


module.exports = {

    searchDocument

};