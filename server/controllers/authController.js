const User = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


// ==========================================
// INSCRIPTION
// ==========================================

exports.register = (req, res) => {

    const {
        nom,
        prenom,
        email,
        telephone,
        password
    } = req.body;


    User.findByEmail(email, (err, result) => {

        if (err)
            return res.status(500).json(err);


        if (result.length > 0) {

            return res.status(400).json({
                message: "Cet email existe déjà"
            });

        }


        bcrypt.hash(password, 10, (err, hash) => {

            if (err)
                return res.status(500).json(err);


            const newUser = {

                nom,
                prenom,
                email,
                telephone,
                password: hash

            };


            User.create(newUser, (err, result) => {

                if (err)
                    return res.status(500).json(err);


                res.json({

                    message: "Compte créé avec succès",
                    id: result.insertId

                });

            });

        });

    });

};


// ==========================================
// CONNEXION
// ==========================================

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

            console.error(
                "ERREUR MYSQL LOGIN :",
                err
            );

            return res.status(500).json({

                message:
                    "Erreur lors de la recherche de l'utilisateur"

            });

        }


        if (result.length === 0) {

            return res.status(404).json({

                message: "Utilisateur introuvable"

            });

        }


        const user = result[0];


        // ==========================================
        // VÉRIFICATION DU BLOCAGE
        // ==========================================

        if (user.locked_until) {

            const lockedUntil =
                new Date(user.locked_until);

            const now = new Date();


            if (lockedUntil > now) {

                const remainingMinutes =
                    Math.ceil(
                        (lockedUntil - now) / 60000
                    );


                return res.status(429).json({

                    message:
                        `Trop de tentatives incorrectes. ` +
                        `Votre compte est temporairement bloqué. ` +
                        `Réessayez dans ${remainingMinutes} minute(s).`

                });

            }


            // ==========================================
            // BLOCAGE EXPIRÉ
            // ==========================================

            User.resetLoginAttempts(
                user.id,
                (resetErr) => {

                    if (resetErr) {

                        console.error(
                            "ERREUR RESET BLOCAGE :",
                            resetErr
                        );

                        return res.status(500).json({

                            message:
                                "Erreur lors de la réinitialisation du compte"

                        });

                    }


                    verifyPassword();

                }
            );

            return;

        }


        // ==========================================
        // VÉRIFIER LE MOT DE PASSE
        // ==========================================

        verifyPassword();


        function verifyPassword() {

            bcrypt.compare(
                password,
                user.password,
                (err, same) => {

                    if (err) {

                        console.error(
                            "ERREUR BCRYPT :",
                            err
                        );

                        return res.status(500).json({

                            message:
                                "Erreur lors de la vérification du mot de passe"

                        });

                    }


                    // ==========================================
                    // MOT DE PASSE INCORRECT
                    // ==========================================

                    if (!same) {

                        const attempts =
                            Number(user.login_attempts || 0) + 1;


                        // ==========================================
                        // 5 TENTATIVES → BLOCAGE 15 MINUTES
                        // ==========================================

                        if (attempts >= 5) {

                            User.lockAccount(
                                user.id,
                                (lockErr) => {

                                    if (lockErr) {

                                        console.error(
                                            "ERREUR BLOCAGE :",
                                            lockErr
                                        );

                                        return res.status(500).json({

                                            message:
                                                "Erreur lors du blocage du compte"

                                        });

                                    }


                                    return res.status(429).json({

                                        message:
                                            "Trop de tentatives incorrectes. " +
                                            "Votre compte est bloqué pendant 15 minutes."

                                    });

                                }
                            );

                            return;

                        }


                        // ==========================================
                        // ENREGISTRER LA TENTATIVE
                        // ==========================================

                        User.incrementLoginAttempts(
                            user.id,
                            (attemptErr) => {

                                if (attemptErr) {

                                    console.error(
                                        "ERREUR TENTATIVES :",
                                        attemptErr
                                    );

                                    return res.status(500).json({

                                        message:
                                            "Erreur lors de l'enregistrement de la tentative"

                                    });

                                }


                                const remaining =
                                    5 - attempts;


                                return res.status(401).json({

                                    message:
                                        `Mot de passe incorrect. ` +
                                        `Il vous reste ${remaining} tentative(s).`

                                });

                            }
                        );

                        return;

                    }


                    // ==========================================
                    // MOT DE PASSE CORRECT
                    // ==========================================

                    User.resetLoginAttempts(
                        user.id,
                        (resetErr) => {

                            if (resetErr) {

                                console.error(
                                    "ERREUR RESET TENTATIVES :",
                                    resetErr
                                );

                                return res.status(500).json({

                                    message:
                                        "Erreur lors de la réinitialisation des tentatives"

                                });

                            }


                            // ==========================================
                            // JWT
                            // ==========================================

                            if (!process.env.JWT_SECRET) {

                                console.error(
                                    "ERREUR : JWT_SECRET MANQUANT"
                                );

                                return res.status(500).json({

                                    message:
                                        "JWT_SECRET non configuré sur le serveur"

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

                                message:
                                    "Connexion réussie",

                                token,

                                user: {

                                    id: user.id,
                                    nom: user.nom,
                                    prenom: user.prenom,
                                    role: user.role

                                }

                            });

                        }
                    );

                }
            );

        }

    });

};