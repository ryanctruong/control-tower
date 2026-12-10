import { useState } from "react";
import { NavLink } from "@ryanctruong/ui"
import { Home, Cloud, ChartNoAxesColumn, UserKey } from "lucide-react";

const Navbar = () => {
    const navLinks = [
        { href: "/", label: "Overview", lucideIcon: Home },
        { href: "/projects", label: "Project Analytics", lucideIcon: ChartNoAxesColumn },
        { href: "/gcp-costs", label: "Cloud & Costs", lucideIcon: Cloud },
    ];
    const [activeHref, setActiveHref] = useState(() => {
        const pathname = window.location.pathname;
        return navLinks.some(({ href }) => href === pathname) || pathname === "/login"
            ? pathname
            : "/";
    });

    return (
        <>
            <div className="bg-foam-green p-2 px-4" />
            <nav className="sticky top-0 z-20 border-b border-foam-green/50 bg-pale-cream px-4 md:px-8">
                <div className="relative mx-auto w-full max-w-6xl py-2 flex justify-between">
                    <div className="flex flex-col gap-1 lg:flex-row lg:gap-2">
                        {navLinks.map(({ href, label, lucideIcon }) => (
                            <div key={href} onClick={() => setActiveHref(href)}>
                                <NavLink href={href} active={activeHref === href}
                                    variant="primary" label={label} lucideIcon={lucideIcon}
                                />
                            </div>
                        ))}
                    </div>
                    <div className="flex flex-col gap-1 lg:flex-row lg:gap-2">
                        <div onClick={() => setActiveHref("/login")}>
                            <NavLink href="/login" active={activeHref === "/login"}
                                variant="primary" label="Login" lucideIcon={UserKey}
                            />
                        </div>
                    </div>
                </div>
            </nav >
        </>
    )
}

export default Navbar;