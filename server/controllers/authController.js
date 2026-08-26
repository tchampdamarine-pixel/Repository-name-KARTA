const User = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


// INSCRIPTION

exports.register = (req,res)=>{


    const {
        nom,
        prenom,
        email,
        telephone,
        password
    } = req.body;


    User.findByEmail(email,(err,result)=>{


        if(err)
            return res.status(500).json(err);



        if(result.length > 0){

            return res.status(400).json({
                message:"Cet email existe déjà"
            });

        }



        bcrypt.hash(password,10,(err,hash)=>{


            if(err)
                return res.status(500).json(err);



            const newUser={

                nom,
                prenom,
                email,
                telephone,
                password:hash

            };


            User.create(newUser,(err,result)=>{


                if(err)
                    return res.status(500).json(err);



                res.json({

                    message:"Compte créé avec succès",
                    id:result.insertId

                });


            });


        });


    });


};



// CONNEXION

// CONNEXION

exports.login = (req, res) => {

    const { email, password } = req.body;

    console.log("LOGIN :", email);

    if (!email || !password) {
        return res.status(400).json({
            message: "Email et mot de passe obligatoires"
        });
    }

    User.findByEmail(email, (err, result) => {

        if (err) {
            console.error("ERREUR MYSQL LOGIN :", err);

            return res.status(500).json({
                message: "Erreur lors de la recherche de l'utilisateur"
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                message: "Utilisateur introuvable"
            });
        }

        const user = result[0];

        bcrypt.compare(password, user.password, (err, same) => {

            if (err) {
                console.error("ERREUR BCRYPT :", err);

                return res.status(500).json({
                    message: "Erreur lors de la vérification du mot de passe"
                });
            }

            if (!same) {
                return res.status(401).json({
                    message: "Mot de passe incorrect"
                });
            }

            if (!process.env.JWT_SECRET) {

                console.error("ERREUR : JWT_SECRET MANQUANT");

                return res.status(500).json({
                    message: "JWT_SECRET non configuré sur le serveur"
                });
            }

            const token = jwt.sign(
                {
                    id: user.id,
                    role: user.role
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: "1d"
                }
            );

            return res.json({

                message: "Connexion réussie",

                token,

                user: {
                    id: user.id,
                    nom: user.nom,
                    prenom: user.prenom,
                    role: user.role
                }

            });

        });

    });

};