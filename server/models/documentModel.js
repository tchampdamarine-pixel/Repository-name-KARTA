const db = require("../config/db");


const Document = {


    create:(document, callback)=>{


        const sql = `
        INSERT INTO found_documents
        (
            user_id,
            document_type,
            document_number,
            place_found,
            date_found,
            photo
        )
        VALUES (?,?,?,?,?,?)
        `;


        db.query(
            sql,
            [
                document.user_id,
                document.document_type,
                document.document_number,
                document.place_found,
                document.date_found,
                document.photo
            ],
            callback
        );

    },



    findByNumber:(number,callback)=>{


        const sql=`
        SELECT *
        FROM found_documents
        WHERE document_number=?
        `;


        db.query(
            sql,
            [number],
            callback
        );


    },



    getAll:(callback)=>{


        const sql=`
        SELECT *
        FROM found_documents
        ORDER BY created_at DESC
        `;


        db.query(sql,callback);

    }



};


module.exports = Document;