import api from "./api";


// =====================================
// Statistiques Dashboard Admin
// =====================================

export const getAdminStats = () => {

    return api.get("/admin/stats");

};




// =====================================
// Derniers documents
// =====================================

export const getRecentDocuments = () => {

    return api.get("/admin/recent-documents");

};