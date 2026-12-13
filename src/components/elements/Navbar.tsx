import DcsLogo from "@/components/elements/DcsLogo";
import {logout} from "@/config/firebaseConfig";
import type {ActionLinkButton} from "@/types/global-types";
import {LOGO_SLOT_ATTRIBUTE, LOGO_TRANSITION_NAME} from "@/utils/viewTransition";
import {getDisplayName} from "@/utils/user";
import type {User} from "firebase/auth";
import {ChevronRightIcon, LogOutIcon, SettingsIcon, UserIcon} from "lucide-react";
import {useEffect, useRef, useState} from "react";
import {useNavigate} from "react-router-dom";

// Logo nella navbar e slot di atterraggio dell'animazione in transizione login => home
const LandingSpot = ({ destination }: { destination: string }) => {
    const navigate = useNavigate();
    
    return (
        <div 
            role="img" 
            aria-label="Dynamic CS" 
            className="grid size-[5.25em] place-items-center text-sm rounded-full hover:dcs-fake-glass"
            onClick={() => navigate(`${destination ?? ""}`)}
        >
            <DcsLogo {...{[LOGO_SLOT_ATTRIBUTE]: ''}} style={{viewTransitionName: LOGO_TRANSITION_NAME}} className="dcs-logo-neon cursor-pointer scale-105" />
        </div>
    )
};

const UserMenu = ({ user }: { user: User | null }) => {
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState<boolean>(false)
    const menuRef = useRef<HTMLDivElement>(null);
    const iconSize = 20;

    // chiude il menu se clicco al di fuori
    useEffect(() => {
        if (!isOpen) return;

        const handlePointerDown = (event: PointerEvent) => {
            if (!menuRef.current?.contains(event.target as Node)) setIsOpen(false);
        };

        document.addEventListener("pointerdown", handlePointerDown);
        return () => document.removeEventListener("pointerdown", handlePointerDown);
    }, [isOpen]);

    const buttons: ActionLinkButton[] = [
        {
            id: "profile",
            label: "Profilo",
            icon: <UserIcon size={iconSize} />,
            destination: "/profile"
        },
        {
            id: "settings",
            label: "Impostazioni",
            icon: <SettingsIcon size={iconSize} />,
            destination: "/settings"
        },
        {
            id: "logout",
            label: "Esci",
            icon: <LogOutIcon size={iconSize} />,
            destination: "/login",
            function: logout,
        }
    ];

    return (
        <div ref={menuRef} className="relative w-fit">
            <div
                data-open={isOpen}
                onClick={() => setIsOpen(!isOpen)}
                className="dcs-menu-trigger"
            >
                <div className="flex items-center gap-3">
                    {user?.photoURL ? (
                        <img src={user?.photoURL} className="rounded-full size-12"/>
                    ) : (
                        <span className="grid size-12 place-items-center rounded-full border border-(--accent-border) bg-(--accent-bg)">
                           <UserIcon size={22} />
                        </span>
                    )}

                    <p className="max-w-48 truncate text-base font-semibold">{getDisplayName(user)}</p>
                </div>

                <ChevronRightIcon size={16} className={`mx-2.5 ${isOpen ? "rotate-90" : ""}`} />
            </div>

            {/* menu */}
            <div
                onClick={() => setIsOpen(false)}
                className={`dcs-menu-under ${isOpen ? "dcs-menu-open" : "dcs-menu-close"} space-y-1`}
            >
                {buttons.map((button: ActionLinkButton) => (
                    <button
                        key={button.id}
                        onClick={async () => {
                           if (button.function) await button.function();
                            navigate(button.destination);
                        }}
                        className="dcs-menu-item"
                    >
                        {button?.icon}
                        {button.label}
                    </button>
                ))}
            </div>
        </div>
    );
};

const Navbar = ({ user }: { user: User | null }) => {
    return (
        <nav className="flex items-center gap-6 py-4 sm:py-5 lg:gap-8">
            <div className="flex shrink-0 justify-center sm:dcs-rail">
                <LandingSpot destination="/" />
            </div>

            <div className="ml-auto">
                <UserMenu user={user} />
            </div>
        </nav>
    );
};
export default Navbar;