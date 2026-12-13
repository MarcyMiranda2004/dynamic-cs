import {Link} from "react-router-dom";
import {HomeIcon} from "lucide-react";
import DcsLogo from "@/components/elements/DcsLogo";
import GlassTile from "@/components/common/glass/GlassTile";

const NotFoundPage = () => (
    <div className="dcs-page">
        <div className="dcs-page-body pt-10 sm:pt-16">
            <GlassTile as="section" className="mx-auto grid w-full max-w-md justify-items-center gap-5 p-8 sm:p-10">
                <div className="flex h-44 items-center justify-center">
                    <DcsLogo label="404" size="md" />
                </div>

                <div className="grid justify-items-center gap-2">
                    <h1 className="dcs-display text-center text-2xl">Pagina non trovata</h1>
                    <p className="text-center text-sm text-(--text)/60">La pagina che cerchi non esiste o è stata spostata.</p>
                </div>

                <Link to="/" className="dcs-btn dcs-btn-primary mt-2">
                    <HomeIcon size={16} aria-hidden="true" />
                    Torna alla home
                </Link>
            </GlassTile>
        </div>
    </div>
);
export default NotFoundPage;
