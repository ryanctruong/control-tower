import { Home, Cloud, ChartNoAxesColumn, UserKey } from "lucide-react";
import NavigationLink from "./NavigationLink";

const Navbar = () => {
    const navLinks = [
        { href: "/", label: "Overview", lucideIcon: Home },
        { href: "/projects", label: "Project Analytics", lucideIcon: ChartNoAxesColumn },
        { href: "/gcp-costs", label: "Cloud & Costs", lucideIcon: Cloud },
    ];
    return (
        <aside className="sticky top-0 z-20 border-b border-foam-green/50 bg-pale-cream md:relative md:h-screen md:w-16 md:shrink-0 md:border-b-0 md:border-r">
            <div className="h-2 bg-foam-green md:absolute md:inset-y-0 md:left-0 md:h-full md:w-2" />
            <nav aria-label="Primary navigation" className="group px-4 py-2 md:absolute md:inset-y-0 md:left-0 md:flex md:w-16 md:flex-col md:border-l-[6px] md:border-foam-green md:bg-pale-cream md:px-2 md:py-8 md:shadow-lg md:transition-[width] md:duration-200 md:hover:w-64">
                <div className="flex min-w-0 gap-1 overflow-x-auto md:flex-col md:gap-2 md:overflow-visible">
                    {navLinks.map(({ href, label, lucideIcon }) => (
                        <NavigationLink key={href} href={href} label={label} lucideIcon={lucideIcon} />
                    ))}
                </div>
                <div className="ml-auto shrink-0 md:mt-auto md:ml-0">
                    <NavigationLink href="/login" label="Login" lucideIcon={UserKey} />
                </div>
            </nav >
        </aside>
    )
}

export default Navbar;