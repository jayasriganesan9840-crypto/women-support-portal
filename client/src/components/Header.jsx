
import React from "react";
import { ShieldCheck } from "lucide-react";

const Header = () => {
    return (
        <header className="main-header">
            <div className="header-logo">
                <ShieldCheck size={38} />
            </div>

            <div className="header-content">
                <h1>Women Support & Awareness Portal</h1>
                <p>Empowering Women Through Rights, Resources and Support</p>
            </div>
        </header>
    );
};

export default Header;
