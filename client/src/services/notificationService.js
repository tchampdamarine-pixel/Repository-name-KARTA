import API from "./api";


export const getNotifications = ()=>{

    return API.get("/notifications");

};



export const markNotificationAsRead = (id)=>{

    return API.put(`/notifications/${id}`);

};