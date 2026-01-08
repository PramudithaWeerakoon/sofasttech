import { ReactNode } from "react";

interface PageSectionProps {
    children: ReactNode;
    backgroundColor?: string;
    className?: string;
}

export const PageSection = ({
    children,
    backgroundColor = "bg-white",
    className = ""
}: PageSectionProps) => {
    return (
        <section className={`py-16 lg:py-24 ${backgroundColor} ${className}`}>
            <div className="px-8 lg:px-16 xl:px-24 2xl:px-32">
                {children}
            </div>
        </section>
    );
};
