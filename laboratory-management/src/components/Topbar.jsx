// components/Topbar.js
import React from "react";// optional separate CSS file for styling
import Navbar from "./Navbar";
function Topbar() {
  return (<>
    <div className="topbar">
      <span>Welcome, Admin</span>
      <span>Notifications: 3</span>
      <button className="logout-btn">Logout</button>
    </div>
    {/* <Navbar /> */}
    </>
  );
}

export default Topbar;
