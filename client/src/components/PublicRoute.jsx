import { Navigate, Outlet } from "react-router-dom"

function PublicRoute() {
    const token = localStorage.getItem('token')

    if(!token) {
        return <Outlet/>
    }

    return <Navigate to={'/'} replace/>
}

export default PublicRoute