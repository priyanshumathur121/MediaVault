import { useEffect, useState } from "react"
import { fetchPhotos , fetchVideos , fetchGIF } from "../api/media_api"
import { useDispatch, useSelector } from "react-redux"
import { setError, setLoading, setresults, appendResults } from "../../REDUX/search_slice"
import Result_tab from "./Result_tab"

const ResultGrid = () => {
    const dispatch=useDispatch()
    const{query,results,activeTab,error,loading}=useSelector((store)=>store.search)
    const [page,setPage]=useState(1)
    const [loadingMore,setLoadingMore]=useState(false)

    useEffect(()=>{
      setPage(1)
    },[query,activeTab])

   useEffect (function(){
    let data =[]
    const getData=async()=>{
      if(page===1){
        dispatch(setLoading())
      } else {
        setLoadingMore(true)
      }
      try {
        if(activeTab=='Photos'){
 let response=await fetchPhotos(query,page)
        data=  response.data.results.map((item)=>({
           id:item.id,
           type:'photos',
           description:item.alt_description,
           src:item.urls.regular,
           thumbnail:item.links.html
        }))
     }
     else if(activeTab=='Videos'){
       let response=await fetchVideos(query,page)
        data= response.data.hits.map((item)=>({
           id:item.id,
           type:'videos',
           description:'',
           src:item.videos.small.url,
           thumbnail:item.pageURL
        }))
     }
     else{
       let response=await fetchGIF(query,page)
        data= response.data.data.map((item)=>({
           id:item.id,
           type:'gif',
           description:item.title,
           src:item.images.fixed_height.url,
           thumbnail:item.url
        }))}
        if(page===1){
          dispatch(setresults(data))
        } else {
          dispatch(appendResults(data))
        }
      } catch (err) {
        dispatch(setError(err.message))
      } finally {
        setLoadingMore(false)
      }
     }
     getData()
   },[query,activeTab,page,dispatch])

   useEffect(()=>{
    const handleScroll=()=>{
      if(window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 200){
        if(!loading && !loadingMore){
          setPage((prev)=>prev+1)
        }
      }
    }
    window.addEventListener("scroll",handleScroll)
    return ()=>window.removeEventListener("scroll",handleScroll)
   },[loading,loadingMore])

   if(error)return<h1 className="text-center text-white mt-6">{error}</h1>
   if(loading && page===1)return<h1 className="text-center text-white mt-6">Loading...</h1>
  return (
    <div className="w-full px-3 sm:px-5 mt-4 pb-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {results.map((item,idx)=>{
          return <div key={`${item.id}-${idx}`}>
            <Result_tab item={item} />
          </div>
        })}
      </div>
      {loadingMore && <h1 className="text-center text-white mt-6">Loading more...</h1>}
    </div>
  )
}

export default ResultGrid