import API from "./api";

export const createLostDocument = (data) => {
    return API.post("/lost", data);
};

export const getLostDocuments = () => {
    return API.get("/lost");
};