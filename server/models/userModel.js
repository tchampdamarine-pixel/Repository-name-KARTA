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


    findByEmail: (email, callback) => {

        const sql = `
        SELECT * FROM users 
        WHERE email = ?
        `;

        db.query(sql, [email], callback);

    },


    findById: (id, callback) => {

        const sql = `
        SELECT id,nom,prenom,email,telephone,role
        FROM users
        WHERE id=?
        `;

        db.query(sql, [id], callback);

    },


    // ==========================================
    // AUGMENTER LE NOMBRE DE TENTATIVES
    // ==========================================

    incrementLoginAttempts: (id, callback) => {

        const sql = `
        UPDATE users
        SET login_attempts = login_attempts + 1
        WHERE id = ?
        `;

        db.query(sql, [id], callback);

    },


    // ==========================================
    // BLOQUER LE COMPTE
    // ==========================================

    lockAccount: (id, callback) => {

        const sql = `
        UPDATE users
        SET login_attempts = 5,
            locked_until = DATE_ADD(NOW(), INTERVAL 15 MINUTE)
        WHERE id = ?
        `;

        db.query(sql, [id], callback);

    },


    // ==========================================
    // RÉINITIALISER LES TENTATIVES
    // ==========================================

    resetLoginAttempts: (id, callback) => {

        const sql = `
        UPDATE users
        SET login_attempts = 0,
            locked_until = NULL
        WHERE id = ?
        `;

        db.query(sql, [id], callback);

    }

};


module.exports = User;
