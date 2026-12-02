import type {User} from "firebase/auth";
import {UserIcon} from "lucide-react";

const ProfilePage = ({ user }: { user: User | null }) => {

    return (
        <div className="dcs-container text-left">
            <h1 className="text-2xl font-semibold">Profilo</h1>

            <div className="mt-8 flex flex-col gap-5">
                <section className="flex flex-col gap-3">
                    {user?.photoURL ? (
                        <img src={user?.photoURL} className="rounded-lg size-20"/>
                    ) : (
                        <span className="flex items-center rounded-lg p-2 border border-(--accent-border) bg-(--accent-bg)">
                           <UserIcon size={18} />
                        </span>
                    )}
                </section>
            </div>
        </div>
    );
}; 
export default ProfilePage;