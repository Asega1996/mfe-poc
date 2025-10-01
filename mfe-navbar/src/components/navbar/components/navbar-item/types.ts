import { NavigationStrategy } from "./constants/navigation-strategy"

export type NavbarItemTypes = {
    label: string,
    urls: string[],
    icon?: React.ReactNode,
    navigationStrategy?: NavigationStrategy
}