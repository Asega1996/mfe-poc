import React from "react"
import { NavbarItemTypes } from "./types"
import { NavigationStrategy } from "./constants/navigation-strategy";
import { executeStrategy } from "./utils/strategy";

export const NavBarItem: React.FC<NavbarItemTypes> = (props: NavbarItemTypes) => {

    const { label, urls, icon, navigationStrategy = NavigationStrategy.NewTab } = props;

    const openLink = () => {
        executeStrategy(navigationStrategy, urls);
    }

    return (<a onClick={openLink} target="_blank" rel="noopener noreferrer" className="navbar__links__link">
        {icon} {label}
    </a>)
}