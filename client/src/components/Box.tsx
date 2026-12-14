import type { HTMLAttributes, PropsWithChildren } from "react";
import type { LucideIcon } from "lucide-react";

type BoxProps = PropsWithChildren<HTMLAttributes<HTMLElement>> & {
    label: string;
    icon: LucideIcon;
    contentClassName?: string;
};

const Box = ({ children, className = "", label, icon: Icon, contentClassName, ...props }: BoxProps) => {
    return (
        <article
            {...props}
            className={`flex min-w-0 flex-col rounded-2xl border border-foam-green bg-white/70 ${className}`}
        >
            <div className="flex shrink-0 items-start justify-between gap-3">
                <h2 className="min-w-0 text-sm font-medium leading-5 text-stone-600">{label}</h2>
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-forest-green/60" aria-hidden="true" />
            </div>
            {contentClassName ? <div className={contentClassName}>{children}</div> : children}
        </article>
    );
};

export default Box;
