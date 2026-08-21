const Document = require("../models/documentModel");



// Ajouter une pièce trouvée

exports.createDocument=(req,res)=>{


    const data={

        user_id:req.user.id,

        document_type:req.body.document_type,

        document_number:req.body.document_number,

        place_found:req.body.place_found,

        date_found:req.body.date_found,

        photo:req.file ? req.file.filename : null

    };



    Document.create(data,(err,result)=>{


        if(err){

            return res.status(500).json(err);

        }


        res.json({

            message:"Pièce enregistrée avec succès",

            id:result.insertId

        });


    });


};




// Rechercher une pièce

exports.searchDocument=(req,res)=>{


    const number=req.params.number;



    Document.findByNumber(number,(err,result)=>{


        if(err)
            return res.status(500).json(err);



        if(result.length===0){

            return res.json({

                message:"Aucune pièce trouvée"

            });

        }



        res.json(result[0]);


    });


};




// Afficher toutes les pièces

exports.getDocuments=(req,res)=>{


    Document.getAll((err,result)=>{


        if(err)
            return res.status(500).json(err);



        res.json(result);


    });


};