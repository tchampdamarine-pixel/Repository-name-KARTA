const express = require("express");

const router = express.Router();


const {
    createFoundDocument
} = require("../controllers/foundDocumentController");


const authMiddleware = require("../middleware/authMiddleware");



router.post(

    "/",

    authMiddleware,

    createFoundDocument

);



module.exports = router;