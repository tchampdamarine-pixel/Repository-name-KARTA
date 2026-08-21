const jwt = require("jsonwebtoken");



const authMiddleware = (req, res, next) => {


    // Récupérer le token

    const authHeader =
    req.headers.authorization;



    if(!authHeader){

        return res.status(401).json({

            message:"Accès refusé : token manquant"

        });

    }



    // Format attendu :
    // Bearer TOKEN

    const token =
    authHeader.split(" ")[1];



    if(!token){

        return res.status(401).json({

            message:"Token invalide"

        });

    }




    try {


        const decoded =
        jwt.verify(

            token,

            process.env.JWT_SECRET

        );



        // Stocker les informations utilisateur

        req.user = decoded;



        next();



    } catch(error){


        return res.status(401).json({

            message:"Token expiré ou invalide"

        });


    }


};



module.exports = authMiddleware;