import { NavLink } from "@ryanctruong/ui"
import { Home } from "lucide-react";


const Navbar = () => {
    return (
        <>
            <div className="bg-foam-green p-2 px-4" />
            <nav className="sticky top-0 z-20 border-b border-foam-green/50 bg-pale-cream px-4 md:px-8">
                <div className="relative mx-auto w-full max-w-6xl py-2">
                    <NavLink href="https://www.google.com" target="_blank" rel="noopener noreferrer"
                        active={false} variant="primary" label="Home" lucideIcon={Home}
                    />
                </div>
            </nav>
        </>
    )
}

export default Navbar;