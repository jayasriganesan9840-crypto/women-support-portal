
import React from "react";
import { Link } from "react-router-dom";
import { Home, BookOpen, LayoutDashboard, LogIn } from "lucide-react";

const Navbar = () => {
    return (
        <nav className="main-navbar">
            <Link to="/">
                <Home size={18} />
                Home
            </Link>

            <Link to="/resources">
                <BookOpen size={18} />
                Resources
            </Link>

            <Link to="/admin-login">
                <LogIn size={18} />
                Admin Login
            </Link>

            <Link to="/dashboard">
                <LayoutDashboard size={18} />
                Dashboard
            </Link>
        </nav>
    );
};

export default Navbar;
