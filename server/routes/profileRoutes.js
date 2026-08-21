const express = require("express");

const router = express.Router();



const {

    getProfile,

    updateProfile

} = require("../controllers/profileController");



const authMiddleware =
require("../middleware/authMiddleware");




// Voir profil

router.get(

    "/",

    authMiddleware,

    getProfile

);




// Modifier profil

router.put(

    "/",

    authMiddleware,

    updateProfile

);



module.exports = router;