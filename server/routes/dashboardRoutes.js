const express = require("express");

const router = express.Router();


// =====================================
// Controller
// =====================================

const {
    getDashboard
} = require("../controllers/dashboardController");


// =====================================
// Middleware authentification
// =====================================

const authMiddleware =
    require("../middleware/authMiddleware");


// =====================================
// Dashboard utilisateur
// GET /api/dashboard
// =====================================

router.get(
    "/",
    authMiddleware,
    getDashboard
);


// =====================================
// Export
// =====================================

module.exports = router;