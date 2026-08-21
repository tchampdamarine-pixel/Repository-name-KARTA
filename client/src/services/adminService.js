import API from "./api";


export const getAdminStats = ()=>{

    return API.get("/admin/stats");

};



export const getUsers = ()=>{

    return API.get("/admin/users");

};