import { useEffect, useState } from "react"

const useFetch = (initialUrl)=>{
    const [url, setUrl] = useState(initialUrl);
    const [data,setData] = useState(null)
   useEffect(()=>{
     fetch(url).then(res=>res.json()).then(result=>{
        setData(result)
    })
   },[url])
    return [data,setUrl]
}
export default useFetch