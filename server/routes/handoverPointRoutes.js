const express = require("express");

const router = express.Router();


const {

    getHandoverPoints,

    createHandoverPoint,

    deleteHandoverPoint

} = require("../controllers/handoverPointController");


const authMiddleware =
require("../middleware/authMiddleware");



router.get(
    "/",
    authMiddleware,
    getHandoverPoints
);



router.post(
    "/",
    authMiddleware,
    createHandoverPoint
);



router.delete(
    "/:id",
    authMiddleware,
    deleteHandoverPoint
);



module.exports = router;