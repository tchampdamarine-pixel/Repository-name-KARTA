const db = require("../config/db");


const Recovery = {


    create:(request,callback)=>{


        const sql = `
        INSERT INTO recovery_requests
        (
            document_id,
            user_id,
            proof
        )
        VALUES (?,?,?)
        `;


        db.query(
            sql,
            [
                request.document_id,
                request.user_id,
                request.proof
            ],
            callback
        );

    },



    getAll:(callback)=>{


        const sql = `
        SELECT 
        recovery_requests.*,
        users.nom,
        users.prenom,
        found_documents.document_type,
        found_documents.document_number

        FROM recovery_requests

        JOIN users
        ON recovery_requests.user_id = users.id

        JOIN found_documents
        ON recovery_requests.document_id = found_documents.id

        ORDER BY created_at DESC
        `;


        db.query(sql,callback);

    },



    updateStatus:(id,status,callback)=>{


        const sql = `
        UPDATE recovery_requests
        SET status=?
        WHERE id=?
        `;


        db.query(
            sql,
            [
                status,
                id
            ],
            callback
        );

    }


};


module.exports = Recovery;