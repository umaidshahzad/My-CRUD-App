import { useEffect, useState } from "react";
import { GetPOST } from "./api/GetApi";
import { Box } from "./UI/BOX";
import { Form } from "./UI/Form";

const App=()=>{
  const[info,setInfo]=useState([]);
  const[edited_data,setEditiedData]=useState(null);
  const getPOSTdata=async()=>{
try {
  const response =await GetPOST();
  // console.log(response);
  setInfo(response.data);
  console.log(response.data);
  console.log(info);
} catch (error) {
  console.error(error);
}
  }
  useEffect(()=>{
    getPOSTdata();
  },[])
  return <>
<Form info={info} setInfo={setInfo} edited_data={ edited_data} setEditiedData={setEditiedData}/>
 
  <ol className="grid-container">
  {
    info.map((currElement)=>{
      return <Box  key={currElement.id} currElement={currElement} onDelete={(id) =>
  setInfo(prevInfo => prevInfo.filter(item => item.id !== id))
}
onEdit={setEditiedData}
/>
    })
  }
  
  </ol>
  
  </>
}
export default App;
