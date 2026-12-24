import { useEffect } from "react"
import { fetchPhotos , fetchVideos , fetchGIF } from "../api/media_api"
import { useDispatch, useSelector } from "react-redux"
import { setError, setLoading, setresults } from "../../REDUX/search_slice"
import Result_tab from "./Result_tab"





const ResultGrid = () => {
    const dispatch=useDispatch()
    const{query,results,activeTab,error,loading}=useSelector((store)=>store.search)
    
   useEffect (function(){
    let data =[]
    const getData=async()=>{
        dispatch(setLoading())
      try {
        if(activeTab=='Photos'){
 let response=await fetchPhotos(query)
        data=  response.data.results.map((item)=>({
           id:item.id,
           type:'photos',
           description:item.alt_description,
           src:item.urls.raw,
           thumbnail:item.links.html
        }))
     }
     else if(activeTab=='Videos'){
       let response=await fetchVideos(query)
        data= response.data.hits.map((item)=>({
           id:item.id,
           type:'videos',
           description:'',
           src:item.videos.small.url,
           thumbnail:item.pageURL
        }))
     }
     else{
       let response=await fetchGIF(query)
        data= response.data.data.map((item)=>({
           id:item.id,
           type:'gif',
           description:item.title,
           src:item.images.fixed_height.url,
           thumbnail:item.url
        }))}
        dispatch(setresults(data))
      } catch (err) {
        
        dispatch(setError(err.message))
      }
        
     }
     getData()
   },[query,activeTab,dispatch])
   if(error)return<h1>{error}</h1>
   if(loading)return<h1>Loading...</h1>
  return (
    <div className=" flex h-40 w-full flex-wrap mt-4  gap-5 px-2 ml-1 ">
      {results.map((item,idx)=>{
        return <div key={idx}>
          <Result_tab item={item} />
        </div>

        
      })}
    </div>
  )
}

export default ResultGrid