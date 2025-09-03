import { useEffect, useState } from "react"
import { POSTMethod } from "../api/GetApi";

export const Form=({info,setInfo,edited_data,setEditiedData})=>{
    const[input,setInput]=useState({
        title:"",
        body:""
    });
useEffect(()=>{
if(edited_data){
    setInput({
        title:edited_data.title,
        body:edited_data.body
    })
}
},[edited_data])
const updatePOSTdata=()=>{
setInfo(info.map((item)=>item.id===edited_data.id?{...item,...input}:item))
setInput({title:"",body:""});
setEditiedData(null);
}
    const handleInput=(e)=>{
        const name=e.target.name;
        const value=e.target.value;
   setInput((prev)=>{
    return{
        ...prev,[name]:value //dynamicallly
    }
   })
    }
    const addPOSTdata=async()=>{
        const res=await POSTMethod(input);
        if(res.status===201){
            setInfo([...info,res.data]);
            setInput({title:"",body:""});
        }
    }
    const handleSubmit=(e)=>{
        e.preventDefault();
        if(edited_data){
            updatePOSTdata();
        }
        else{
        addPOSTdata();
    }
}
    //update


    return<>
    <form onSubmit={handleSubmit}>
      <div className="inputs-container">
        <label htmlFor="add-title"></label>
 <input className="add-title" placeholder="Add-Title"
 id="add-title"
 name="title"
 value={input.title}
 onChange={handleInput}
 
 />
 <label htmlFor="add-post"></label>
  <input className="add-post" placeholder="Add-Post"
   id="add-post"
 name="body"
 value={input.body}
 onChange={handleInput}/>
  <button type="submit" className="add-btn" 
  >{edited_data?"Edit":"Add"}</button>

  </div>
  </form>
</>
}