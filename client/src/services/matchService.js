import api from "./api";


// =====================================
// Correspondances ADMIN
// =====================================

export const getAllMatches = () => {

    return api.get("/matches/all");

};



// =====================================
// Correspondances UTILISATEUR
// =====================================

export const getUserMatches = () => {

    return api.get("/matches/my-matches");

};



// =====================================
// Vérifier une correspondance
// =====================================

export const checkMatch = (data) => {

    return api.post("/matches/check", data);

};