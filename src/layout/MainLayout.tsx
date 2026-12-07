import { Outlet } from "react-router"
import SideBar from "./Sidebar";
import Topbar from "./Topbar";

function MainLayout(){

    return (
        <div>
            <SideBar/>
            <div>
                <Topbar/>
                <main>
                    <Outlet/>
                </main>
            </div>
        </div>
    );
}
export default MainLayout;