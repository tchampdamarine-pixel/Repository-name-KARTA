const express = require("express");

const router = express.Router();


const documentController =
require("../controllers/documentController");


const authMiddleware =
require("../middleware/authMiddleware");


const upload =
require("../middleware/uploadMiddleware");



// Ajouter une pièce avec photo

router.post(
"/",
authMiddleware,
upload.single("photo"),
documentController.createDocument
);



// Recherche

router.get(
"/search/:number",
documentController.searchDocument
);



// Liste

router.get(
"/",
documentController.getDocuments
);



module.exports = router;