import { useContext, useEffect } from 'react'
import { AuthContext } from '../context/AuthContext'
import { Outlet, useNavigate } from 'react-router-dom';

const ProtectedRoutes = () => {
    
    const navigate = useNavigate();

    const { token } = useContext(AuthContext);
    useEffect(()=>{
        if(!token){
            navigate("/login")
        }

    },[token])
    return token?<Outlet/>:<div>
        Loading
    </div>
    
}

export default ProtectedRoutes
