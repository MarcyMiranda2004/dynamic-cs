import {useEffect, useRef} from "react";
import {Outlet, useLocation} from "react-router-dom";
import Navbar from "@/components/elements/Navbar";
import Sidebar from "@/components/elements/Sidebar";
import type {User} from "firebase/auth";

// Blurred color spots behind the app
const SPOT = 'absolute rounded-full blur-spot max-sm:blur-[2.56rem]';

const SPOTS = [
    'size-180 -top-60 -left-60 bg-red-500 opacity-[var(--spot-opacity)] max-sm:size-70 max-sm:-top-20 max-sm:-left-20',
    'size-160 -top-55 -right-55 bg-purple-500 opacity-[var(--spot-opacity)] max-sm:size-64 max-sm:-top-18 max-sm:-right-18',
    'size-150 -bottom-50 -right-50 bg-emerald-500 opacity-[var(--spot-opacity)] max-sm:size-60 max-sm:-bottom-16 max-sm:-right-16',
    'size-140 -bottom-45 -left-45 bg-amber-500 opacity-[var(--spot-opacity)] max-sm:size-56 max-sm:-bottom-14 max-sm:-left-14',
];

const AppBackground = () => (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-(--bg)">
        {SPOTS.map((spot) => <div key={spot} className={`${SPOT} ${spot}`} />)}
        <div className="absolute inset-0 bg-(--bg)/40" />
    </div>
);

const AppLayout = ({ user }: { user: User | null }) => {
    const mainRef = useRef<HTMLElement>(null);
    const {pathname} = useLocation();

    // main is what scrolls, so reset it on route change
    useEffect(() => {
        mainRef.current?.scrollTo({top: 0});
    }, [pathname]);

    return (
        <div className="dcs-app-shell isolate">
            <AppBackground />

            <header className="dcs-frame">
                <Navbar user={user} />
            </header>

            <div className="dcs-app-body dcs-frame">
                <Sidebar scrollRef={mainRef} />

                <main ref={mainRef} className="dcs-main-shell">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};
export default AppLayout;
