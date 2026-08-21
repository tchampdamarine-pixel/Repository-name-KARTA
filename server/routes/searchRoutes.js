const express = require("express");

const router = express.Router();


const {
    searchDocument

} = require("../controllers/searchController");



router.get(
    "/",
    searchDocument
);



module.exports = router;