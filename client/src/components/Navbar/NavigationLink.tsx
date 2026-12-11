import { NavLink } from "@ryanctruong/ui";
import type { LucideIcon } from "lucide-react";
import { useLinkClickHandler, useMatch } from "react-router";

const NavigationLink = ({ href, label, lucideIcon }: {
    href: string;
    label: string;
    lucideIcon: LucideIcon;
}) => {
    const active = useMatch({ path: href, end: true }) !== null;
    const handleClick = useLinkClickHandler<HTMLAnchorElement>(href);

    return (
        <NavLink href={href} active={active} onClick={handleClick}
            variant="primary" label={label} lucideIcon={lucideIcon}
            className="md:w-11 md:justify-center md:gap-0 md:px-0 md:group-hover:w-full md:group-hover:justify-start md:group-hover:gap-2 md:group-hover:px-3 md:[&>span]:hidden md:group-hover:[&>span]:inline"
        />
    );
};

export default NavigationLink;
