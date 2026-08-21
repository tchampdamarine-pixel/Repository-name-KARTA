const express = require("express");

const router = express.Router();


// Controllers

const {
    getUsers,
    getUserById,
    deleteUser,
    updateUser
} = require("../controllers/adminUserController");


// Middlewares

const authMiddleware =
require("../middleware/authMiddleware");


const adminMiddleware =
require("../middleware/adminMiddleware");





// =====================================
// Liste de tous les utilisateurs
// GET /api/admin/users
// =====================================

router.get(

    "/",

    authMiddleware,

    adminMiddleware,

    getUsers

);





// =====================================
// Obtenir un utilisateur par son ID
// GET /api/admin/users/:id
// =====================================

router.get(

    "/:id",

    authMiddleware,

    adminMiddleware,

    getUserById

);





// =====================================
// Supprimer un utilisateur
// DELETE /api/admin/users/:id
// =====================================

router.delete(

    "/:id",

    authMiddleware,

    adminMiddleware,

    deleteUser

);

// =====================================
// Modifier un utilisateur
// PUT /api/admin/users/:id
// =====================================

router.put(

    "/:id",

    authMiddleware,

    adminMiddleware,

    updateUser

);



module.exports = router;