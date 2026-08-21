import api from "./api";


// ==============================
// Enregistrer un document retrouvé
// ==============================

export const createFoundDocument = (data) => {

    return api.post(
        "/found",
        data
    );

};


// ==============================
// Récupérer tous les documents retrouvés
// ==============================

export const getFoundDocuments = () => {

    return api.get(
        "/found"
    );

};