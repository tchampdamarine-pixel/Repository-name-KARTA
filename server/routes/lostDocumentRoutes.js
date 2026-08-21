const express = require("express");
const router = express.Router();

const {
    createLostDocument,
    getLostDocuments
} = require("../controllers/lostDocumentController");

const authMiddleware = require("../middleware/authMiddleware");

router.post(
    "/",
    authMiddleware,
    createLostDocument
);

router.get(
    "/",
    authMiddleware,
    getLostDocuments
);

module.exports = router;