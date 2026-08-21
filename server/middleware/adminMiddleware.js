const adminMiddleware = (req, res, next) => {


    // Vérifier que l'utilisateur existe
    if(!req.user){

        return res.status(401).json({

            message:"Utilisateur non authentifié"

        });

    }



    // Vérifier le rôle administrateur

    if(req.user.role !== "admin"){


        return res.status(403).json({

            message:"Accès refusé : administrateur uniquement"

        });


    }



    next();


};



module.exports = adminMiddleware;