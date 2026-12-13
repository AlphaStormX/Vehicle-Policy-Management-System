
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import { Outlet } from "react-router";

function Home() {
  return (
    <div className="admin-layout">

     
      <Navbar />

      <div className="admin-body">

        
        <Sidebar />

       
        <main className="main-content">
          <Outlet />
        </main>

      </div>
    </div>
  );
}

export default Home;
