import type {User} from "firebase/auth";
import {PencilIcon} from "lucide-react";
import Badge from "@/components/common/glass/Badge";
import GlassTile from "@/components/common/glass/GlassTile";
import PageHeader from "@/components/common/glass/PageHeader";
import SectionTitle from "@/components/common/glass/SectionTitle";
import StatTile from "@/components/common/glass/StatTile";
import ProfileDetailRow from "@/components/profile/ProfileDetailRow";
import {gamesSheets} from "@/types/games";
import {MOCK_CHARACTERS} from "@/mocks/mockData";
import {formatShortDate} from "@/utils/dateFormat";
import {getDisplayName, getInitials} from "@/utils/user";
import {isDraft} from "@/utils/creationProgress";

const SYSTEMS_USED = new Set(MOCK_CHARACTERS.map((character) => character.gameSystem)).size;
const FAVORITES = MOCK_CHARACTERS.filter((character) => character.isFavorite).length;
const DRAFTS = MOCK_CHARACTERS.filter(isDraft).length;

const getProviderLabel = (user: User | null): string => {
    const providerId = user?.providerData[0]?.providerId;
    if (providerId === "google.com") return "Google";
    if (providerId === "password") return "Email e password";
    return "Account";
};

const ProfilePage = ({user}: {user: User | null}) => {
    const displayName = getDisplayName(user);
    const emailVerified = Boolean(user?.emailVerified);

    return (
        <div className="dcs-page [--page-max:64rem]">
            <PageHeader eyebrow="Account" title="Profilo" />

            <div className="dcs-page-body">
                <GlassTile className="flex flex-wrap items-center gap-x-6 gap-y-5 p-5 sm:p-7">
                    {user?.photoURL ? (
                        <img
                            src={user.photoURL}
                            alt={`Foto profilo di ${displayName}`}
                            referrerPolicy="no-referrer"
                            className="size-20 shrink-0 rounded-3xl object-cover sm:size-24"
                        />
                    ) : (
                        <span
                            aria-hidden="true"
                            className="dcs-display flex size-20 shrink-0 items-center justify-center rounded-3xl bg-[#ff5c80] text-3xl text-[#14161a] sm:size-24 sm:text-4xl"
                        >
                            {getInitials(displayName)}
                        </span>
                    )}

                    <div className="min-w-0 flex-1 basis-52">
                        <h2 className="dcs-display text-3xl wrap-break-word">{displayName}</h2>
                        <p className="mt-1.5 text-sm wrap-break-word text-(--text)/60">{user?.email ?? "Email non disponibile"}</p>

                        <div className="mt-3 flex flex-wrap items-center gap-2">
                            <Badge>{getProviderLabel(user)}</Badge>
                            <Badge color={emailVerified ? "#b6f26b" : "#ffbf3f"} dot>
                                {emailVerified ? "Email verificata" : "Email non verificata"}
                            </Badge>
                        </div>
                    </div>

                    <button type="button" className="dcs-btn dcs-btn-ghost w-full sm:ml-auto sm:w-auto">
                        <PencilIcon size={16} aria-hidden="true" />
                        Modifica profilo
                    </button>
                </GlassTile>

                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                    <StatTile label="Personaggi" value={MOCK_CHARACTERS.length} accent="#a07bff" />
                    <StatTile label="Sistemi usati" value={SYSTEMS_USED} accent="#38d5ff" hint={`su ${gamesSheets.length}`} />
                    <StatTile label="Preferiti" value={FAVORITES} accent="#ffbf3f" />
                    <StatTile label="Bozze" value={DRAFTS} accent="#ff4d6d" />
                </div>

                <section className="grid gap-3">
                    <SectionTitle title="Dettagli account" />

                    <GlassTile className="px-4 sm:px-6">
                        <dl className="divide-y divide-(--text)/8">
                            <ProfileDetailRow
                                label="Nome utente"
                                value={displayName}
                                action={
                                    <button
                                        type="button"
                                        aria-label="Modifica nome utente"
                                        className="dcs-btn dcs-btn-ghost shrink-0 px-3 text-xs"
                                    >
                                        Modifica
                                    </button>
                                }
                            />
                            <ProfileDetailRow label="Email" value={user?.email ?? "—"} />
                            <ProfileDetailRow label="Iscritto dal" value={formatShortDate(user?.metadata.creationTime)} />
                            <ProfileDetailRow label="Ultimo accesso" value={formatShortDate(user?.metadata.lastSignInTime)} />
                        </dl>
                    </GlassTile>
                </section>
            </div>
        </div>
    );
};
export default ProfilePage;
