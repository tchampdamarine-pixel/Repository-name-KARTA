const express = require("express");

const router = express.Router();

const {
    createRecoveryRequest,
    getRecoveryRequests,
    validateRecovery
} = require("../controllers/recoveryController");

const authMiddleware =
    require("../middleware/authMiddleware");


router.post(
    "/request",
    authMiddleware,
    createRecoveryRequest
);


router.get(
    "/",
    authMiddleware,
    getRecoveryRequests
);


router.put(
    "/validate",
    authMiddleware,
    validateRecovery
);


module.exports = router;