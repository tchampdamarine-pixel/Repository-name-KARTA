import API from "./api";

export const addFoundDocument = (formData) => {
    return API.post("/documents", formData);
};

export const searchDocument = (number) => {
    return API.get(`/documents/${number}`);
};

export const getDocuments = () => {
    return API.get("/documents");
};