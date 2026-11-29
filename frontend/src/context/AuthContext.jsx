import { createContext, useContext, useEffect, useState } from 'react'; import { request } from '../api';
const AuthContext = createContext(null);
export function AuthProvider({ children }) { const [user,setUser]=useState(null); const [loading,setLoading]=useState(true);
 useEffect(()=>{ const token=localStorage.getItem('recipehub_token'); if(!token){setLoading(false);return;} request('/auth/me').then(d=>setUser(d.user)).catch(()=>localStorage.removeItem('recipehub_token')).finally(()=>setLoading(false)); },[]);
 const login=async(credentials)=>{const d=await request('/auth/login',{method:'POST',body:JSON.stringify(credentials)});localStorage.setItem('recipehub_token',d.token);setUser(d.user);};
 const register=async(payload)=>{const d=await request('/auth/register',{method:'POST',body:JSON.stringify(payload)});localStorage.setItem('recipehub_token',d.token);setUser(d.user);};
 const logout=()=>{localStorage.removeItem('recipehub_token');setUser(null);};
 const updateUser=(next)=>setUser(next);
 return <AuthContext.Provider value={{user,loading,login,register,logout,updateUser}}>{children}</AuthContext.Provider>; }
export const useAuth=()=>useContext(AuthContext);
