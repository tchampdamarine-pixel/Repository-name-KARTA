import API from "./api";


export const searchDocument = (data)=>{

    return API.get(
        `/search?type=${data.type}&number=${data.number}`
    );

};