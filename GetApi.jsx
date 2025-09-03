import  axios  from "axios";

const api=axios.create({ //create an instance first
    baseURL:"https://jsonplaceholder.typicode.com"
});
//get
export const GetPOST=()=>{
    const result=api.get("/posts");
    return result;
}
//delete
export const DELETEPOST=(id)=>{
    return api.delete(`/posts/${id}`);
}

//post
export const POSTMethod=(post)=>{
    return api.post("/posts",post);
}