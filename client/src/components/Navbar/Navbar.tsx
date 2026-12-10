import { Home, Cloud, ChartNoAxesColumn, UserKey } from "lucide-react";
import NavigationLink from "../NavigationLink/NavigationLink";

const Navbar = () => {
    const navLinks = [
        { href: "/", label: "Overview", lucideIcon: Home },
        { href: "/projects", label: "Project Analytics", lucideIcon: ChartNoAxesColumn },
        { href: "/gcp-costs", label: "Cloud & Costs", lucideIcon: Cloud },
    ];
    return (
        <>
            <div className="bg-foam-green p-2 px-4" />
            <nav className="sticky top-0 z-20 border-b border-foam-green/50 bg-pale-cream px-4 md:px-8">
                <div className="relative mx-auto w-full max-w-6xl py-2 flex justify-between">
                    <div className="flex flex-col gap-1 lg:flex-row lg:gap-2">
                        {navLinks.map(({ href, label, lucideIcon }) => (
                            <NavigationLink key={href} href={href} label={label} lucideIcon={lucideIcon} />
                        ))}
                    </div>
                    <div className="flex flex-col gap-1 lg:flex-row lg:gap-2">
                        <NavigationLink href="/login" label="Login" lucideIcon={UserKey} />
                    </div>
                </div>
            </nav >
        </>
    )
}

export default Navbar;