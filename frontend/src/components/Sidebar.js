import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./sidebar.css";

function Sidebar() {

    const location = useLocation();

    const menus = [

        {
            name: "Dashboard",
            path: "/dashboard",
            icon: "🏠"
        },

        {
            name: "Patients",
            path: "/patients",
            icon: "🧑‍⚕️"
        },

        {
            name: "Doctors",
            path: "/doctor",
            icon: "👨‍⚕️"
        },

        {
            name: "Appointments",
            path: "/appointments",
            icon: "📅"
        },

        {
            name: "AI Prediction",
            path: "/predict",
            icon: "🤖"
        },

        {
            name: "History",
            path: "/history",
            icon: "📊"
        },

        {
            name: "Reports",
            path: "/reports",
            icon: "📄"
        }

    ];

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        window.location.href = "/login";

    };

    return (

        <div className="sidebar">

            <div className="logo">

                <h2>🏥 AI Hospital</h2>

                <p>Management System</p>

            </div>

            <ul className="menu">

                {menus.map((menu) => (

                    <li
                        key={menu.path}
                        className={
                            location.pathname === menu.path
                                ? "active"
                                : ""
                        }
                    >

                        <Link to={menu.path}>

                            <span
                                style={{
                                    marginRight: "10px"
                                }}
                            >
                                {menu.icon}
                            </span>

                            {menu.name}

                        </Link>

                    </li>

                ))}

            </ul>

            <div className="sidebar-footer">

                <button
                    className="logout-btn"
                    onClick={logout}
                >
                    Logout
                </button>

            </div>

        </div>

    );

}

export default Sidebar;