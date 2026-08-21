const db = require("../config/db");


// ======================================
// Obtenir tous les points de remise
// ======================================

const getHandoverPoints = (req, res) => {

    const sql = `

        SELECT *

        FROM handover_points

        ORDER BY id DESC

    `;


    db.query(sql, (err, result) => {


        if(err){

            return res.status(500).json({

                message:"Erreur récupération points de remise",

                error:err

            });

        }


        res.json(result);


    });

};





// ======================================
// Créer un point de remise
// ======================================

const createHandoverPoint = (req,res)=>{


    const {

        name,

        address,

        phone


    } = req.body;



    const sql = `

        INSERT INTO handover_points

        (

            name,

            address,

            phone

        )


        VALUES (?,?,?)

    `;



    db.query(

        sql,

        [

            name,

            address,

            phone

        ],


        (err,result)=>{


            if(err){

                return res.status(500).json({

                    message:"Erreur création point",

                    error:err

                });

            }



            res.status(201).json({

                message:"Point de remise ajouté",

                id:result.insertId

            });


        }

    );


};





// ======================================
// Supprimer un point de remise
// ======================================

const deleteHandoverPoint = (req,res)=>{


    const {id}=req.params;



    const sql = `

        DELETE FROM handover_points

        WHERE id=?

    `;



    db.query(

        sql,

        [id],

        (err)=>{


            if(err){

                return res.status(500).json(err);

            }


            res.json({

                message:"Point supprimé"

            });


        }

    );


};





module.exports = {

    getHandoverPoints,

    createHandoverPoint,

    deleteHandoverPoint

};