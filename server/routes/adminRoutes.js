const express = require("express");

const router = express.Router();


// =====================================
// Contrôleur administrateur
// =====================================

const adminController =
    require("../controllers/adminController");


// =====================================
// Middlewares
// =====================================

const authMiddleware =
    require("../middleware/authMiddleware");

const adminMiddleware =
    require("../middleware/adminMiddleware");


// =====================================
// Vérification
// =====================================

console.log(
    "ADMIN CONTROLLER :",
    Object.keys(adminController)
);

console.log(
    "getAdminStats :",
    typeof adminController.getAdminStats
);

console.log(
    "getUsers :",
    typeof adminController.getUsers
);

console.log(
    "getRecentDocuments :",
    typeof adminController.getRecentDocuments
);


// =====================================
// Statistiques
// =====================================

router.get(
    "/stats",
    authMiddleware,
    adminMiddleware,
    adminController.getAdminStats
);


// =====================================
// Utilisateurs
// =====================================

router.get(
    "/users",
    authMiddleware,
    adminMiddleware,
    adminController.getUsers
);


// =====================================
// Documents récents
// =====================================

router.get(
    "/recent-documents",
    authMiddleware,
    adminMiddleware,
    adminController.getRecentDocuments
);


// =====================================
// Export
// =====================================

module.exports = router;