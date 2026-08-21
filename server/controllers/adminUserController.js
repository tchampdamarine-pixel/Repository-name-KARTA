const db = require("../config/db");


// =====================================
// Liste des utilisateurs
// =====================================

const getUsers = (req, res) => {

    const sql = `
        SELECT
            id,
            nom,
            prenom,
            email,
            telephone,
            role
        FROM users
        ORDER BY id DESC
    `;

    db.query(sql, (err, result) => {

        if (err) {

            console.error(
                "ERREUR RECUPERATION UTILISATEURS :",
                err.message
            );

            return res.status(500).json({
                message: "Erreur récupération utilisateurs",
                error: err.message
            });

        }

        return res.json(result);

    });

};


// =====================================
// Obtenir un utilisateur par ID
// =====================================

const getUserById = (req, res) => {

    const id = req.params.id;

    const sql = `
        SELECT
            id,
            nom,
            prenom,
            email,
            telephone,
            role
        FROM users
        WHERE id = ?
    `;

    db.query(sql, [id], (err, result) => {

        if (err) {

            console.error(
                "ERREUR RECHERCHE UTILISATEUR :",
                err.message
            );

            return res.status(500).json({
                message: "Erreur recherche utilisateur",
                error: err.message
            });

        }

        if (result.length === 0) {

            return res.status(404).json({
                message: "Utilisateur introuvable"
            });

        }

        return res.json(result[0]);

    });

};


// =====================================
// Supprimer un utilisateur
// =====================================

const deleteUser = (req, res) => {

    const id = req.params.id;

    const sql = `
        DELETE FROM users
        WHERE id = ?
    `;

    db.query(sql, [id], (err, result) => {

        if (err) {

            console.error(
                "ERREUR SUPPRESSION UTILISATEUR :",
                err.message
            );

            return res.status(500).json({
                message: "Erreur suppression utilisateur",
                error: err.message
            });

        }

        if (result.affectedRows === 0) {

            return res.status(404).json({
                message: "Utilisateur introuvable"
            });

        }

        return res.json({
            success: true,
            message: "Utilisateur supprimé avec succès"
        });

    });

};


// =====================================
// Modifier un utilisateur
// =====================================

const updateUser = (req, res) => {

    const id = req.params.id;

    const {
        nom,
        prenom,
        email,
        telephone,
        role
    } = req.body;


    // =====================================
    // Vérification des champs
    // =====================================

    if (!nom || !prenom || !email || !role) {

        return res.status(400).json({
            message: "Nom, prénom, email et rôle sont obligatoires"
        });

    }


    // =====================================
    // Vérification du rôle
    // =====================================

    if (role !== "user" && role !== "admin") {

        return res.status(400).json({
            message: "Rôle invalide. Utilisez user ou admin."
        });

    }


    // =====================================
    // Vérifier si l'utilisateur existe
    // =====================================

    const checkSql = `
        SELECT id
        FROM users
        WHERE id = ?
    `;

    db.query(checkSql, [id], (checkErr, checkResult) => {

        if (checkErr) {

            console.error(
                "ERREUR VERIFICATION UTILISATEUR :",
                checkErr.message
            );

            return res.status(500).json({
                message: "Erreur vérification utilisateur",
                error: checkErr.message
            });

        }


        if (checkResult.length === 0) {

            return res.status(404).json({
                message: "Utilisateur introuvable"
            });

        }


        // =====================================
        // Modification
        // =====================================

        const updateSql = `
            UPDATE users
            SET
                nom = ?,
                prenom = ?,
                email = ?,
                telephone = ?,
                role = ?
            WHERE id = ?
        `;

        db.query(
            updateSql,
            [
                nom,
                prenom,
                email,
                telephone || null,
                role,
                id
            ],
            (err, result) => {

                if (err) {

                    console.error(
                        "ERREUR MODIFICATION UTILISATEUR :",
                        err.message
                    );

                    return res.status(500).json({
                        message: "Erreur modification utilisateur",
                        error: err.message
                    });

                }


                return res.json({
                    success: true,
                    message: "Utilisateur modifié avec succès"
                });

            }
        );

    });

};


// =====================================
// Vérification des fonctions
// =====================================

console.log("ADMIN USER CONTROLLER :", {
    getUsers: typeof getUsers,
    getUserById: typeof getUserById,
    deleteUser: typeof deleteUser,
    updateUser: typeof updateUser
});


// =====================================
// Exportations
// =====================================

module.exports = {

    getUsers,
    getUserById,
    deleteUser,
    updateUser

};