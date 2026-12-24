import { Outlet } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import EditBar from "../edit/EditBar.jsx";

function Layout() {
  return (
    <div className="site">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <EditBar />
    </div>
  );
}

export default Layout;
