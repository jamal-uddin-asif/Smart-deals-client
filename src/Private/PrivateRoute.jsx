import React, { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";
import { Navigate } from "react-router";

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  if(loading){
    return <p className="text-5xl">Loading</p>
  }
    
  if(!user){
    return <Navigate to={'/login'}></Navigate>
  }

  return <div>{children}</div>;
};

export default PrivateRoute;
