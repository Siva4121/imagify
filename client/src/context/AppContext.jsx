import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from 'axios'
import {useNavigate } from 'react-router-dom' 

export const AppContext = createContext();

const AppContextProvider = (props) => {
    const [user, setUser] = useState(null);
    const [showLogin, setShowLogin] = useState(false);
    const [token, setToken] = useState(localStorage.getItem('token'))
    const [credit, setCredit] = useState(0)

    const navigate= useNavigate()
    const backendUrl = (import.meta.env.VITE_BACKEND_URL ||"http://localhost:4000")



    const loadCreditsData = async () => {
    try {
        if (!token) return;

        const { data } = await axios.post(
            backendUrl + '/api/user/credits',
            {},
            { headers: { token } }
        );

        if (data.success) {
            setCredit(data.credits || 0);
            setUser(data.user);
        } else {
            setCredit(0);
            toast.error(data.message);
        }

    } catch (error) {
        console.log(error);
        setCredit(0);
        toast.error("Failed to load credits");
    }
};

    const generateImage =async (prompt) => {
        try {
            const {data}= await axios.post(backendUrl + '/api/image/generate-image',{prompt},{headers:{token}})
            if(data.success){
                loadCreditsData();
                return data.resultImage;
            }else{
                toast.error(data.message)
                loadCreditsData()
                if(data.creditBalance ===0){
                    navigate('/buycredit')
                }
            }
        } catch (error) {
            toast.error(error.message)
        }
    }
    const logout=()=>{
        localStorage.removeItem('token');
        setToken('')
        setUser(null)
    }

    useEffect(()=>{
        if(token){
            loadCreditsData()
        }
    },[token])

    const value = {
        user, setUser, showLogin, setShowLogin, backendUrl, token, setToken, credit, setCredit,loadCreditsData,logout,generateImage
    }
    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}
export default AppContextProvider