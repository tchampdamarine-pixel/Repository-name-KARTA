const express = require("express");

const router = express.Router();

const {
    checkMatch,
    getUserMatches,
    getAllMatches,
    verifyMatch,
    rejectMatch
} = require("../controllers/matchController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

console.log("=== DIAGNOSTIC MATCH ROUTES ===");
console.log("checkMatch :", typeof checkMatch);
console.log("getUserMatches :", typeof getUserMatches);
console.log("getAllMatches :", typeof getAllMatches);
console.log("verifyMatch :", typeof verifyMatch);
console.log("rejectMatch :", typeof rejectMatch);
console.log("authMiddleware :", typeof authMiddleware);
console.log("adminMiddleware :", typeof adminMiddleware);
console.log("================================");

// =====================================
// Vérification correspondance
// =====================================

router.post(
    "/check",
    authMiddleware,
    checkMatch
);


// =====================================
// Correspondances utilisateur
// =====================================

router.get(
    "/my-matches",
    authMiddleware,
    getUserMatches
);


// =====================================
// Correspondances ADMIN
// =====================================

router.get(
    "/all",
    authMiddleware,
    adminMiddleware,
    getAllMatches
);


// =====================================
// VALIDER UNE CORRESPONDANCE - ADMIN
// =====================================

router.put(
    "/:id/verify",
    authMiddleware,
    adminMiddleware,
    verifyMatch
);


// =====================================
// REFUSER UNE CORRESPONDANCE - ADMIN
// =====================================

router.put(
    "/:id/reject",
    authMiddleware,
    adminMiddleware,
    rejectMatch
);


module.exports = router;