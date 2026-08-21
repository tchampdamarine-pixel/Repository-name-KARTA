import { Navigate, Outlet } from "react-router-dom";


function AdminRoutes(){


    const user = JSON.parse(
        localStorage.getItem("user")
    );



    if(!user){

        return <Navigate to="/login" />;

    }



    if(user.role !== "admin"){

        return <Navigate to="/dashboard" />;

    }



    return <Outlet />;


}


export default AdminRoutes;