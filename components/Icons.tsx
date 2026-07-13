/**
 * Ornamental thin gold flourish line-art icons used in the stats bar and
 * recognitions grid. Pure decorative SVGs — no external icon set covers
 * this look, so they're hand-drawn here.
 */

export type IconProps = { className?: string };

export function IconTrefoil({ className }: IconProps) {
    return (
        <svg viewBox="0 0 32 32" fill="none" className={className}>
            {[0, 120, 240].map((deg) => (
                <path
                    key={deg}
                    d="M16 17 C12.2 17 9 13.8 9 10 C9 7 11.5 5 14 6 C13.4 8.5 14.2 11.8 16 17 Z"
                    stroke="currentColor"
                    strokeWidth="1.1"
                    strokeLinejoin="round"
                    transform={`rotate(${deg} 16 17)`}
                />
            ))}
            <path d="M16 17 L16 26 M13.2 23 L18.8 23" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
    );
}

export function IconBlossom({ className }: IconProps) {
    return (
        <svg viewBox="0 0 32 32" fill="none" className={className}>
            {[0, 72, 144, 216, 288].map((deg) => (
                <ellipse
                    key={deg}
                    cx="16"
                    cy="7.5"
                    rx="2.6"
                    ry="4.2"
                    stroke="currentColor"
                    strokeWidth="1.1"
                    transform={`rotate(${deg} 16 11)`}
                />
            ))}
            <circle cx="16" cy="11" r="1.4" stroke="currentColor" strokeWidth="1.1" />
            <path d="M16 12.5 L16 26" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
            <path d="M16 19 C13 19 11.5 21 11 23" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
            <path d="M16 21 C19 21 20.5 22.7 21 24.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
    );
}

export function IconSprout({ className }: IconProps) {
    return (
        <svg viewBox="0 0 32 32" fill="none" className={className}>
            <ellipse cx="16" cy="9" rx="3.2" ry="4.4" stroke="currentColor" strokeWidth="1.1" />
            <path d="M16 13 L16 26" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
            <path
                d="M16 17 C12.5 17 10.5 19 9.5 22 C13 22.4 15.3 20.7 16 17 Z"
                stroke="currentColor"
                strokeWidth="1.1"
                strokeLinejoin="round"
            />
            <path
                d="M16 20 C19.5 20 21.5 21.7 22.5 24.5 C19 24.9 16.7 23.4 16 20 Z"
                stroke="currentColor"
                strokeWidth="1.1"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function IconTriCluster({ className }: IconProps) {
    return (
        <svg viewBox="0 0 32 32" fill="none" className={className}>
            <path d="M16 9.5 L9.5 21 M16 9.5 L22.5 21 M9.5 21 L22.5 21" stroke="currentColor" strokeWidth="1" />
            <circle cx="16" cy="9.5" r="3" stroke="currentColor" strokeWidth="1.1" />
            <circle cx="9.5" cy="21" r="3" stroke="currentColor" strokeWidth="1.1" />
            <circle cx="22.5" cy="21" r="3" stroke="currentColor" strokeWidth="1.1" />
        </svg>
    );
}

export function IconRosette({ className }: IconProps) {
    const dots = Array.from({ length: 8 }, (_, i) => (i * 360) / 8);
    return (
        <svg viewBox="0 0 32 32" fill="none" className={className}>
            <circle cx="16" cy="16" r="10.5" stroke="currentColor" strokeWidth="1.1" />
            {dots.map((deg) => (
                <circle
                    key={deg}
                    cx="16"
                    cy="6.3"
                    r="1.15"
                    stroke="currentColor"
                    strokeWidth="1"
                    transform={`rotate(${deg} 16 16)`}
                />
            ))}
            <circle cx="16" cy="16" r="2.1" stroke="currentColor" strokeWidth="1.1" />
        </svg>
    );
}

export function IconTrophy({ className }: IconProps) {
    return (
        <svg viewBox="0 0 32 32" fill="none" className={className}>
            <path
                d="M11 8 H21 V13 C21 16.5 18.7 19 16 19 C13.3 19 11 16.5 11 13 Z"
                stroke="currentColor"
                strokeWidth="1.1"
                strokeLinejoin="round"
            />
            <path
                d="M11 9 C7.8 9 6.8 11.2 7.8 13.2 C8.5 14.7 9.8 15.2 11 15.2"
                stroke="currentColor"
                strokeWidth="1.1"
                strokeLinecap="round"
            />
            <path
                d="M21 9 C24.2 9 25.2 11.2 24.2 13.2 C23.5 14.7 22.2 15.2 21 15.2"
                stroke="currentColor"
                strokeWidth="1.1"
                strokeLinecap="round"
            />
            <path
                d="M16 19 L16 22.5 M13 25.5 H19 M14.3 22.5 L13.6 25.5 M17.7 22.5 L18.4 25.5"
                stroke="currentColor"
                strokeWidth="1.1"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function IconPeople({ className }: IconProps) {
    return (
        <svg viewBox="0 0 32 32" fill="none" className={className}>
            <circle cx="12" cy="11.5" r="3.1" stroke="currentColor" strokeWidth="1.1" />
            <path
                d="M6 24 C6 19.3 8.6 16.6 12 16.6 C15.4 16.6 18 19.3 18 24"
                stroke="currentColor"
                strokeWidth="1.1"
                strokeLinecap="round"
            />
            <circle cx="21.5" cy="12.5" r="2.6" stroke="currentColor" strokeWidth="1.1" />
            <path
                d="M17 24 C17.2 20.3 19.1 18 21.5 18 C24.2 18 26.3 20.5 26.3 24"
                stroke="currentColor"
                strokeWidth="1.1"
                strokeLinecap="round"
            />
        </svg>
    );
}

export function IconShieldCheck({ className }: IconProps) {
    return (
        <svg viewBox="0 0 32 32" fill="none" className={className}>
            <path
                d="M16 6.5 L24 9.5 V16 C24 21 20.5 24.7 16 26.2 C11.5 24.7 8 21 8 16 V9.5 Z"
                stroke="currentColor"
                strokeWidth="1.1"
                strokeLinejoin="round"
            />
            <path
                d="M12 16.2 L14.7 18.9 L20.2 13.2"
                stroke="currentColor"
                strokeWidth="1.1"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function IconBuilding({ className }: IconProps) {
    return (
        <svg viewBox="0 0 32 32" fill="none" className={className}>
            <path d="M16 6 L25.5 12.5 H6.5 Z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
            <path
                d="M8.5 13.5 V24 M13 13.5 V24 M19 13.5 V24 M23.5 13.5 V24"
                stroke="currentColor"
                strokeWidth="1.1"
                strokeLinecap="round"
            />
            <path d="M6 24 H26 M6.5 26.5 H25.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
    );
}
