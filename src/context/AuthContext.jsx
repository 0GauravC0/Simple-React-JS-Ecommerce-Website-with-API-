import {createContext, useState} from "react";
import {useNavigate} from "react-router-dom";

export const AuthContext = createContext(null);

export default function AuthProvider({children}){
    const [user,setUser] = useState(
        localStorage.getItem("currentUserEmail") ? {email:localStorage.getItem("currentUserEmail")} : null
    );
    const navigate = useNavigate();

    function signUp(email,password){
         const users = JSON.parse(localStorage.getItem('users') || '[]');
         if(users.find(u => u.email === email)){
             return {success: false, error: 'email already exists'};
         }
         const newUser = {email,password};
         users.push(newUser);
         localStorage.setItem('users',JSON.stringify(users));
         localStorage.getItem('currentUserEmail',email);
         setUser({email});

         return {success: true};
    }
    function logIn (email,password){
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find((u)=>u.email === email && u.password === password);

        if(!user){
            return {success:false, error:"Invalid email ID or Password"}
        }
        localStorage.setItem("currentUsersEmail",email);
        setUser({email});

        return {success: true};
    }
    function logOut (){
        localStorage.removeItem('currentUsersEmail');
        navigate('/auth')
        setUser(null);
    }

  return <AuthContext.Provider value={{signUp,user,logOut,logIn}}>
      {children}
  </AuthContext.Provider>;
}