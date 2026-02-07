import { useState } from "react";
import DashBoredLayouts from "./assets/layouts/DashbordLayouts";
import { BrowserRouter,Router,Route,Navigate, Routes } from "react-router-dom";
import Login from "./pages/Login";
import './App.css';

function App() {
  const[IsLoggedIn,setIsLoggedIn]=useState(false)
  return (
  
      <BrowserRouter>
   
         <Routes>
          <Route   path="/Login"  element={<Login setIsLoggedIn={setIsLoggedIn}/>} ></Route>
          <Route path="/dashbord" element={ IsLoggedIn?  <DashBoredLayouts  /> :<Navigate to ="/login"/>}></Route>
          <Route path="*" element={<Navigate to="/Login" />}/>
         </Routes>
   
      </BrowserRouter>
   
  );
}
export default App;
