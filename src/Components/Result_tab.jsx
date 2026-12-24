import { RiSave2Line } from "react-icons/ri";
import { useDispatch } from "react-redux";
import { addCollection } from "../../REDUX/collection_slice";
import toast from "react-hot-toast";

 
const Result_tab = ({ item }) => {
  const dispatch=useDispatch();
  
  return (
    <div className=" relative border border-gray-900  h-70 w-[18vw]">
       <a className=" cursor-pointer" href={item.thumbnail}>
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
          />
        ) : (
          ""
        )}
      </a>

      <div id='bottom' className=" flex w-full absolute text-white px-3 py-5 bottom-0 "><h2 className=" text-lg z-10 capitalize h-13 mr-2  overflow-hidden font-semibold">{item.description}</h2>
      <button onClick={()=>{
         dispatch(addCollection(item))
         toast.success("Added to collection")
      }} className=" absolute right-0 bottom-1 text-sm cursor-pointer h-6  rounded"><RiSave2Line className=" text-xl text-yellow-600 bg-black m-1 rounded " /></button> </div>
      
    </div>
  );
};

export default Result_tab;
