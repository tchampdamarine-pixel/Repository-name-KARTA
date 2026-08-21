const db = require("../config/db");


const LostDocument = {


    create: (document, callback) => {

        const sql = `
        INSERT INTO lost_documents
        (type_document, numero_document, lieu_perte, date_perte, description, user_id)

        VALUES (?, ?, ?, ?, ?, ?)
        `;


        db.query(
            sql,
            [
                document.type_document,
                document.numero_document,
                document.lieu_perte,
                document.date_perte,
                document.description,
                document.user_id
            ],
            callback
        );

    }

};


module.exports = LostDocument;

