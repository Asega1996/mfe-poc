import React, { useState } from "react";
import { NavbarTypes } from "./types";
import { FaGithub, FaBook, FaReact, FaBars, FaTimes } from 'react-icons/fa';
import './style.scss';
import { NavBarItem } from "./components";
import { NavigationStrategy } from "./components/navbar-item/constants/navigation-strategy";
import { useSelector } from "react-redux";
import { RootState } from "../../store";

export const Navbar: React.FC<NavbarTypes> = (props: NavbarTypes) => {
    const { githubUrl = "https://github.com/Asega1996", apiDocsUrl = ["https://github.com/Asega1996"] } = props;
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => setMenuOpen(!menuOpen);

    const counterValue = useSelector((state: RootState) => state.counter.count);

    return (
        <nav className="navbar">
            <div className="navbar__brand">
                <FaReact className="navbar__brand__logo" />
                <h1 className="navbar__brand__title">MFE</h1>
            </div>

            {
                counterValue > 0 && (<div>
                    <h5>Vue BTN Pressed: {counterValue} times</h5>
                </div>)
            }


            <div
                className={`navbar__links ${menuOpen ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
            >
                <NavBarItem urls={[githubUrl]} label="GitHub" icon={<FaGithub />} navigationStrategy={NavigationStrategy.Redirect} />
                <NavBarItem urls={apiDocsUrl} label="API Docs" icon={<FaBook />} navigationStrategy={NavigationStrategy.NewTab} />
            </div>


            <div className="navbar__toggle" onClick={toggleMenu}>
                {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </div>
        </nav>
    );
}