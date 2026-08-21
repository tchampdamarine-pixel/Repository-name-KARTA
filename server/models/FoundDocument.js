const db = require("../config/db");


const FoundDocument = {


    create: (document, callback) => {

        const sql = `
        INSERT INTO found_documents
        (type_document, numero_document, lieu_trouve, date_trouve, description, image, user_id)

        VALUES (?, ?, ?, ?, ?, ?, ?)
        `;


        db.query(
            sql,
            [
                document.type_document,
                document.numero_document,
                document.lieu_trouve,
                document.date_trouve,
                document.description,
                document.image,
                document.user_id
            ],
            callback
        );

    }

};


module.exports = FoundDocument;