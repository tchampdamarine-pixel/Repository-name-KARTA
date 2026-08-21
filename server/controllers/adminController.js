const db = require("../config/db");

// =====================================
// STATISTIQUES ADMIN
// =====================================

const getAdminStats = (req, res) => {

    const sql = `
        SELECT
            (SELECT COUNT(*) FROM users) AS users,
            (SELECT COUNT(*) FROM lost_documents) AS lostDocuments,
            (SELECT COUNT(*) FROM found_documents) AS foundDocuments,
            (SELECT COUNT(*) FROM recovery_requests) AS recoveries,
            (SELECT COUNT(*) FROM matches) AS matches,
            (SELECT COUNT(*) FROM notifications) AS notifications,
            (SELECT COUNT(*) FROM handover_points) AS points
    `;

    db.query(sql, (err, result) => {

        if (err) {

            console.log(
                "ERREUR STATS ADMIN :",
                err.message
            );

            return res.status(500).json({
                message: "Erreur statistiques admin",
                error: err.message
            });

        }

        return res.json(result[0]);

    });

};


// =====================================
// UTILISATEURS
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

            console.log(
                "ERREUR UTILISATEURS :",
                err.message
            );

            return res.status(500).json({
                message: "Erreur utilisateurs",
                error: err.message
            });

        }

        return res.json(result);

    });

};


// =====================================
// DOCUMENTS RECENTS
// =====================================

const getRecentDocuments = (req, res) => {

    const sql = `
        SELECT
            id,
            'Perdu' AS type,
            document_type,
            document_number,
            created_at
        FROM lost_documents
        ORDER BY created_at DESC
        LIMIT 5
    `;

    db.query(sql, (err, result) => {

        if (err) {

            console.log(
                "ERREUR DOCUMENTS RECENTS :",
                err.message
            );

            return res.status(500).json({
                message: "Erreur documents récents",
                error: err.message
            });

        }

        return res.json(result);

    });

};


// =====================================
// EXPORTS
// =====================================

module.exports = {
    getAdminStats,
    getUsers,
    getRecentDocuments
};