import api from "./api";


// Récupérer les points de remise

export const getHandoverPoints = () => {

    return api.get("/handover-points");

};