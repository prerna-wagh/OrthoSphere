
import { createContext, useContext } from "react";
import { User } from "../types/auth.types";

interface AuthContextType{
    user:User|null;
    isAuthenticated:boolean;
    login:(user:User,token:string)=>void;
    logout:()=>void;
}
export const AuthContext=createContext<AuthContextType|undefined>(
    undefined
);
export const useAuth=()=>{
    const context=useContext(AuthContext);

    if(!context){
        throw new Error("useAuth must be used inside AuthProvider");
    }
    return context;
};