import { NavLink } from "@ryanctruong/ui"
import { Home } from "lucide-react";


const Navbar = () => {
    return (
        <nav>
            <div className="bg-foam-green p-2 px-4" />
            <div className="border-b border-forest-green px-4 py-2">
                <NavLink href="https://www.google.com" target="_blank" rel="noopener noreferrer"
                    active={false} variant="primary" label="Home" lucideIcon={Home}
                />
            </div>
        </nav>
    )
}

export default Navbar;