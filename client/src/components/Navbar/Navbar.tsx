import { NavLink } from "@ryanctruong/ui"
import { Home, Cloud, PersonRunning, HatGlasses, UserKey } from "lucide-react";

const Navbar = () => {
    const navLinks = [
        { href: "/", label: "Overview", lucideIcon: Home },
        { href: "/gcp-costs", label: "GCP Costs", lucideIcon: Cloud },
        { href: "/personal-website", label: "Personal Website", lucideIcon: PersonRunning },
        { href: "/ghostbuster", label: "Ghostbuster", lucideIcon: HatGlasses }
    ];

    return (
        <>
            <div className="bg-foam-green p-2 px-4" />
            <nav className="sticky top-0 z-20 border-b border-foam-green/50 bg-pale-cream px-4 md:px-8">
                <div className="relative mx-auto w-full max-w-6xl py-2 flex justify-between">
                    <div className="flex flex-col gap-1 lg:flex-row lg:gap-2">
                        {navLinks.map(({ href, label, lucideIcon }) => (
                            <NavLink key={href} href={href}
                                active={false} variant="primary" label={label} lucideIcon={lucideIcon}
                            />
                        ))}
                    </div>
                    <div className="flex flex-col gap-1 lg:flex-row lg:gap-2">
                        <NavLink key="/login" href="/login"
                            active={false} variant="primary" label="Login" lucideIcon={UserKey}
                        />
                    </div>
                </div>
            </nav >
        </>
    )
}

export default Navbar;