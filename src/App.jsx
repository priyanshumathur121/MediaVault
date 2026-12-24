import { Route, Routes } from "react-router-dom";
import Navbar from "./Components/Navbar";
import HomePage from "./Components/HomePage";
import CollectionPage from "./Components/CollectionPage";
import { Toaster } from "react-hot-toast";





const App = () => {

  return (

    <div className=" bg-black min-h-screen ">
      <Toaster
  position="bottom-right"
  toastOptions={{
    style: {
      background: "#18181b",
      color: "#fff",
      border: "1px solid #27272a",
      fontSize: "14px",
    },
  }}
/>
      <Navbar/>
       <Routes>
  <Route path="/" element={<HomePage/>}/>
  <Route path="/collection" element={<CollectionPage/>}></Route>
 </Routes>
    
     </div>
)};

export default App;
