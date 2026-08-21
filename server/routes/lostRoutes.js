const express = require("express");

const router = express.Router();


const {
    createLostDocument
} = require("../controllers/lostDocumentController");


const authMiddleware = require("../middleware/authMiddleware");



router.post(
    "/",
    authMiddleware,
    createLostDocument
);



module.exports = router;