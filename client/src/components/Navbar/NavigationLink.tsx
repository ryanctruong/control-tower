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
            variant="primary" className="[&>svg]:text-red" label={label} lucideIcon={lucideIcon}
        />
    );
};

export default NavigationLink;
