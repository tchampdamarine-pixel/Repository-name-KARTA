import API from "./api";


export const createRecoveryRequest = (data) => {

    return API.post(
        "/recovery/request",
        data
    );

};



export const getRecoveryRequests = () => {

    return API.get(
        "/recovery"
    );

};