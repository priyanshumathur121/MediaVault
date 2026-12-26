import { RiSave2Line } from "react-icons/ri";
import { useDispatch } from "react-redux";
import { addCollection } from "../../REDUX/collection_slice";
import toast from "react-hot-toast";

const Result_tab = ({ item }) => {
  const dispatch=useDispatch();
  
  return (
    <div className="relative border border-gray-900 h-72 w-full rounded overflow-hidden">
       <a className="cursor-pointer block h-full w-full" href={item.thumbnail} target="_blank" rel="noreferrer">
        {item.type == "photos" ? (
          <img
            className="h-full w-full object-cover object-center"
            src={item.src}
            alt=""
          />
        ) : (
          ""
        )}
        {item.type == "videos" ? (
          <video
            className="h-full w-full object-cover object-center"
            autoPlay
            loop
            muted
            src={item.src}
          ></video>
        ) : (
          ""
        )}
        {item.type == "gif" ? (
          <img
            className="h-full w-full object-cover object-center"
            src={item.src}
            alt=""
          />
        ) : (
          ""
        )}
      </a>

      <div id='bottom' className="flex items-end justify-between w-full absolute text-white px-3 py-3 bottom-0 bg-gradient-to-t from-black/80 to-transparent">
        <h2 className="text-sm sm:text-base z-10 capitalize mr-8 line-clamp-2 font-semibold">{item.description}</h2>
        <button onClick={()=>{
           dispatch(addCollection(item))
           toast.success("Added to collection")
        }} className="absolute right-2 bottom-2 text-sm cursor-pointer rounded">
          <RiSave2Line className="text-xl text-yellow-600 bg-black/80 p-1 box-content rounded" />
        </button>
      </div>
      
    </div>
  );
};

export default Result_tab;