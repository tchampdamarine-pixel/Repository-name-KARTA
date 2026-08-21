// =====================================
// Import des modules
// =====================================

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");


// Charger les variables d'environnement
dotenv.config();


// Initialisation Express
const app = express();



// =====================================
// Middlewares
// =====================================

app.use(cors());

app.use(express.json());



// =====================================
// Connexion Base de données
// =====================================

require("./config/db");



// =====================================
// Import des routes
// =====================================

const authRoutes = require("./routes/authRoutes");

const lostRoutes = require("./routes/lostRoutes");

const foundRoutes = require("./routes/foundRoutes");

const matchRoutes = require("./routes/matchRoutes");

const recoveryRoutes = require("./routes/recoveryRoutes");

const adminRoutes = require("./routes/adminRoutes");

const adminUserRoutes = require("./routes/adminUserRoutes");

const handoverPointRoutes = require("./routes/handoverPointRoutes");

const reportRoutes = require("./routes/reportRoutes");

const profileRoutes = require("./routes/profileRoutes");

const dashboardRoutes = require("./routes/dashboardRoutes");

const notificationRoutes = require("./routes/notificationRoutes");

const searchRoutes = require("./routes/searchRoutes");

console.log("=== VERIFICATION DES ROUTES ===");

console.log("authRoutes :", typeof authRoutes);
console.log("lostRoutes :", typeof lostRoutes);
console.log("foundRoutes :", typeof foundRoutes);
console.log("matchRoutes :", typeof matchRoutes);
console.log("recoveryRoutes :", typeof recoveryRoutes);
console.log("adminRoutes :", typeof adminRoutes);
console.log("adminUserRoutes :", typeof adminUserRoutes);
console.log("handoverPointRoutes :", typeof handoverPointRoutes);
console.log("reportRoutes :", typeof reportRoutes);
console.log("profileRoutes :", typeof profileRoutes);
console.log("dashboardRoutes :", typeof dashboardRoutes);
console.log("notificationRoutes :", typeof notificationRoutes);
console.log("searchRoutes :", typeof searchRoutes);
// =====================================
// Routes API
// =====================================


app.use(
    "/api/auth",
    authRoutes
);



app.use(
    "/api/lost",
    lostRoutes
);



app.use(
    "/api/found",
    foundRoutes
);



app.use(
    "/api/matches",
    matchRoutes
);



app.use(
    "/api/recovery",
    recoveryRoutes
);



app.use(
    "/api/admin",
    adminRoutes
);



app.use(
    "/api/admin/users",
    adminUserRoutes
);



app.use(
    "/api/handover-points",
    handoverPointRoutes
);



app.use(
    "/api/reports",
    reportRoutes
);



app.use(
    "/api/profile",
    profileRoutes
);



app.use(
    "/api/dashboard",
    dashboardRoutes
);
app.use(
    "/api/notifications",
    notificationRoutes
);


// =====================================
// Route test
// =====================================


app.use(
    "/api/search",
    searchRoutes
);

app.get("/",(req,res)=>{

    res.json({

        message:
        "API KRATA fonctionne correctement"

    });

});


// =====================================
// Démarrage serveur
// =====================================


const PORT = process.env.PORT || 5000;


app.listen(PORT,()=>{


    console.log(
        `🚀 Serveur KRATA démarré sur le port ${PORT}`
    );


});