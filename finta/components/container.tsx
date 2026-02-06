import { cn } from "../lib/utils";

export default function Container({ children, className }: Readonly<{ children: React.ReactNode, className?: string }>) {
    return (
        <div>
            <div className={cn("max-w-5xl mx-auto", className)}>
                {children}
            </div>
        </div>
    )
}