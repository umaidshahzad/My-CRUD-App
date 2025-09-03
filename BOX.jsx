
import { DELETEPOST } from "../api/GetApi";

export const Box=({currElement,onDelete,onEdit})=>{
const{title,body,id}=currElement;
const handleDelete=async(id)=>{
    try {const res=await DELETEPOST(id);
        if(res.status==200){
onDelete(id);
        }
        
    } catch (error) {
        
    }
   
}
return<>
<li className="box">
<div className="title">
    <p>Title : {title}</p>
</div>
<div className="body">
    <p>News : {body}</p>
</div>
<div className="btns">
    <button className="edit-btn" onClick={()=>onEdit(currElement)}>EDIT</button>
    <button className="del-btn" onClick={()=>handleDelete(id)}>DELETE</button>
</div>
</li>
</>
}