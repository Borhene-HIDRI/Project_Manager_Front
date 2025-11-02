import API from "./api"

export const getCurrentUser = async () =>{
    try{
        const response = await API.get("/user/me");
        return response.data;
    }catch(error){
        throw new Error("Failed to fetch current user");
    }
};