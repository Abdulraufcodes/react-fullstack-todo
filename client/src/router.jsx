import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";

const router = createBrowserRouter([
    {
        path: '/',
        element: <ProtectedRoute />,
        children:[
            {
                index: true,
                element: <><Navbar /><App /></>
            }
        ]
    },
    // {
    //     path: '/login',
    //     element: <PublicRoute/>,
    //     children: [
    //         {
    //             index:true,
    //             element:<Login/>
    //         }
    //     ]
    // },
    // {
    //     path: '/register',
    //     element: <PublicRoute />,
    //     children: [{
    //         index:true,
    //         element:<Register/>
    //     }]
    // }
    //                               or
    {
        element:<PublicRoute/>,
        children:[
            {
                path:'login',
                element:<Login/>
            },
            {
                path:'register',
                element:<Register/>
            }
        ]
    }
])

export default router