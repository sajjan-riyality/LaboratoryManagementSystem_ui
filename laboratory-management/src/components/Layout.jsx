// components/Layout.js
import Topbar from "./Topbar"; // optional top bar above navbar
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import { Outlet } from "react-router-dom"; // renders child routes

function Layout() {
  return (
    <div className="app-layout">
      {/* Optional Topbar */}
      <Topbar />

      {/* Navbar */}
      <Navbar />

      {/* Body contains sidebar + main scrollable content */}
      <div className="layout-body">
        {/* Sidebar (fixed) */}
        <Sidebar />

        {/* Main content area (scrollable) */}
        <main className="main-content">
          <Outlet /> {/* Renders the routed page */}
          <Footer />
        </main>

        
      </div>
      
    </div>
  );
}

export default Layout;
