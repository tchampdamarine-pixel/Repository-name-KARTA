const db = require("../config/db");


// =====================================
// Voir le profil connecté
// =====================================

const getProfile = (req,res)=>{


    const userId = req.user.id;



    const sql = `

        SELECT

            id,
            nom,
            prenom,
            email,
            telephone,
            role,
            created_at

        FROM users

        WHERE id = ?

    `;



    db.query(

        sql,

        [userId],

        (err,result)=>{


            if(err){

                return res.status(500).json({

                    message:"Erreur récupération profil",

                    error:err

                });

            }



            if(result.length === 0){

                return res.status(404).json({

                    message:"Utilisateur introuvable"

                });

            }



            res.json(result[0]);


        }

    );


};





// =====================================
// Modifier le profil
// =====================================

const updateProfile = (req,res)=>{


    const userId = req.user.id;



    const {

        nom,

        prenom,

        telephone


    } = req.body;



    const sql = `

        UPDATE users

        SET

            nom=?,

            prenom=?,

            telephone=?

        WHERE id=?

    `;



    db.query(

        sql,

        [

            nom,

            prenom,

            telephone,

            userId

        ],


        (err)=>{


            if(err){

                return res.status(500).json({

                    message:"Erreur modification profil",

                    error:err

                });

            }



            res.json({

                message:"Profil modifié avec succès"

            });


        }

    );


};




module.exports = {

    getProfile,

    updateProfile

};