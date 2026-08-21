const db = require("../config/db");


const User = {

    create: (user, callback) => {

        const sql = `
        INSERT INTO users 
        (nom, prenom, email, telephone, password)
        VALUES (?, ?, ?, ?, ?)
        `;

        db.query(
            sql,
            [
                user.nom,
                user.prenom,
                user.email,
                user.telephone,
                user.password
            ],
            callback
        );
    },


    findByEmail: (email, callback)=>{

        const sql = `
        SELECT * FROM users 
        WHERE email = ?
        `;

        db.query(sql,[email],callback);

    },


    findById:(id,callback)=>{

        const sql = `
        SELECT id,nom,prenom,email,telephone,role
        FROM users
        WHERE id=?
        `;

        db.query(sql,[id],callback);

    }

};


module.exports = User;