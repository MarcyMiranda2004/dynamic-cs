import {useEffect, useRef, useState, type CSSProperties, type SubmitEvent, } from "react";
import {Navigate, useNavigate} from "react-router-dom";
import {LOGO_TRANSITION_NAME, navigateWithLogoFlight, prefersReducedMotion} from "@/utils/viewTransition";
import {auth, emailLogin, emailRegister, getAuthErrorMessage, googleLogin, passwordReset, updateUsername} from "@/config/firebaseConfig";
import {EyeIcon, EyeOffIcon} from "lucide-react";
import {useValidatePassword} from "@/hooks/auth/useValidatePassword";

// #region Styles
// Time given to the exit animation before leaving the page
const LEAVE_HOLD_MS = 1100;

const EASE = 'ease-[cubic-bezier(.7,0,.2,1)]';
const LOGO_SIZE = 'clamp(2.5rem, 11vw, 6rem)';

const CARD = 'col-start-1 row-start-1 flex h-[34rem] flex-col self-start rounded-3xl border border-(--text)/12 p-4 text-(--text) shadow-2xl sm:p-6';
const CARD_BACKGROUND: CSSProperties = {background: 'linear-gradient(to bottom, color-mix(in srgb, var(--accent) 24%, var(--bg)), var(--bg) 75%)'};
const FIELD_CLASS = 'w-full rounded-xl border border-(--text)/10 bg-(--text)/5 px-4 py-3 text-sm font-normal text-(--text) outline-none placeholder:text-(--text)/40 focus:border-(--accent)';
const FOOTER_LINK_CLASS = 'cursor-pointer transition hover:text-(--text)';

const SPOT_BASE = 'rounded-full blur-spot animate-spot-grow absolute max-sm:-translate-x-1/2 max-sm:-translate-y-1/2 max-sm:blur-[2.56rem]';

const LOGO_WRAPPER_BASE = 'absolute left-1/2 top-[36%] size-0 translate-x-[.685em] max-sm:translate-x-[.285em]';
const LOGO_WRAPPER_TRANSITION = `transition-transform duration-600 ${EASE} motion-reduce:transition-none`;
const LOGO_WRAPPER_OPEN = 'group-data-[open=true]:translate-x-0 group-data-[open=true]:translate-y-[calc(14vh-230px)] sm:group-data-[open=true]:translate-y-[calc(14vh-266px)] group-data-[open=true]:scale-[.625] max-sm:group-data-[open=true]:scale-[.85] group-data-[open=true]:delay-650';

const LOGO_WRAPPER_LEAVING = 'group-data-[open=true]:translate-x-0 group-data-[open=true]:translate-y-[14vh] group-data-[open=true]:scale-100 group-data-[open=true]:delay-150';

const LOGO_ROW ='isolate absolute left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 items-baseline whitespace-nowrap font-semibold leading-none text-(--text)';

const D_LETTER_BASE = 'inline-block flex-none transition-colors duration-400';
const D_LETTER_OPEN = 'group-data-[open=true]:text-dcs-red';

const YNAMIC_BASE = `inline-block min-w-0 max-w-[4.2em] flex-none [clip-path:inset(-1em_0_-1em_0)] transition-[max-width,opacity] duration-600 ${EASE} motion-reduce:transition-none z-60`;
const YNAMIC_OPEN = 'group-data-[open=true]:max-w-0 group-data-[open=true]:opacity-0';

const LOGO_SPACER_BASE = `inline-block w-[.35em] flex-none transition-[width] duration-600 ${EASE} motion-reduce:transition-none`;
const LOGO_SPACER_OPEN = 'group-data-[open=true]:w-0';

const CS_WRAP = 'relative inline-block flex-none text-dcs-red';

const CTA_BASE = 'absolute left-[calc(50%+var(--logo)*0.685)] max-sm:left-[calc(50%+var(--logo)*0.285)] top-[calc(46%+var(--logo)*2)] -translate-x-1/2 whitespace-nowrap rounded-xl shadow-[0_8px_30px_color-mix(in_srgb,var(--accent)_45%,transparent)] bg-(--accent) px-8 py-2 text-lg font-semibold text-white cursor-pointer';
const CTA_TRANSITION = 'transition duration-300 hover:brightness-110 animate-fade-in';
const CTA_HIDDEN = 'group-data-[open=true]:pointer-events-none group-data-[open=true]:translate-y-3 group-data-[open=true]:opacity-0';

const CARDS_WRAPPER_BASE = 'pointer-events-none absolute left-1/2 top-[calc(50%-76px)] max-sm:top-auto max-sm:bottom-2 grid w-[min(28rem,calc(100vw-2rem))] -translate-x-1/2 translate-y-6 text-left opacity-0';
const CARDS_WRAPPER_TRANSITION = 'transition duration-300 motion-reduce:transition-none';
const CARDS_WRAPPER_REVEAL = 'group-data-[open=true]:pointer-events-auto group-data-[open=true]:translate-y-0 group-data-[open=true]:opacity-100 group-data-[open=true]:delay-1100 group-data-[open=true]:duration-400';

const CARD_SETTLED_CLASS = 'z-[1] translate-y-[22px] scale-[.96] brightness-[.62] opacity-0';
// #endregion

// #region Components
type View = 'login' | 'register' | 'recover';

const AUTH_CONTENT: Record<View, {eyebrow: string, title: string, submitLabel: string}> = {
    login: {eyebrow: 'Accesso', title: 'Apri il tuo archivio', submitLabel: 'Accedi'},
    register: {eyebrow: 'Registrazione', title: 'Crea il tuo archivio', submitLabel: 'Crea account'},
    recover: {eyebrow: 'Recupero password', title: 'Recupera il tuo archivio', submitLabel: 'Invia istruzioni'},
};

const cardClass = (type: View, view: View, previousView: View | null) => {
    if (type === view) return previousView === null ? 'z-[3]' : 'animate-card-in';
    if (type === previousView) return 'animate-card-out';
    return CARD_SETTLED_CLASS;
};

// One animated letter of the logo name
const Letter = ({children, index}: {children: string, index: number}) => (
    <span aria-hidden="true" className="inline-block animate-letter-in motion-reduce:animate-none" style={{animationDelay: `${index * 0.035}s`}}>
        {children}
    </span>
);

// Rings and orbiting dots around the logo
const Orbits = ({className, showDots = true}: {className: string, showDots?: boolean}) => (
    <svg
        viewBox="-52 -52 204 204"
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 overflow-visible transition duration-400 ${className}`}
    >
        <circle cx="50" cy="50" r="95" fill="none" strokeWidth="0.5" strokeOpacity={0.25} style={{stroke: 'var(--gray-600)'}} />
        <circle cx="50" cy="50" r="60" fill="none" strokeWidth="0.5" strokeOpacity={0.25} style={{stroke: 'var(--gray-600)'}} />

        <g className="transform-view origin-[50px_50px] animate-orbit-cw motion-reduce:animate-none drop-shadow-[0_0_8px_var(--color-dcs-red)]">
            {showDots && (
                <>
                    <circle cx="50" cy="-10" r="5" style={{fill: 'var(--color-dcs-red)'}} className="opacity-80"/>
                    <circle cx="50" cy="-10" r="5" transform="rotate(120 50 50)" style={{fill: 'var(--color-dcs-red)'}} className="opacity-80"/>
                    <circle cx="50" cy="-10" r="5" transform="rotate(240 50 50)" style={{fill: 'var(--color-dcs-red)'}} className="opacity-80"/>
                </>
            )}
        </g>

        <g className="transform-view origin-[50px_50px] animate-orbit-ccw motion-reduce:animate-none drop-shadow-[0_0_8px_var(--color-dcs-red)]">
            {showDots && (
                <>
                    <circle cx="50" cy="-45" r="5" transform="rotate(60 50 50)" style={{fill: 'var(--color-dcs-red)'}} className="opacity-80"/>
                    <circle cx="50" cy="-45" r="5" transform="rotate(180 50 50)" style={{fill: 'var(--color-dcs-red)'}} className="opacity-80"/>
                    <circle cx="50" cy="-45" r="5" transform="rotate(300 50 50)" style={{fill: 'var(--color-dcs-red)'}} className="opacity-80"/>
                </>
            )}
        </g>
    </svg>
);

interface AuthCardProps {
    type: View;
    view: View;
    previousView: View | null;
    open: boolean;
    leaving: boolean;
    onSwitch: (next: View) => void;
    onClose: () => void;
    onAuthenticated: () => void;
}

// One card for login, register and password recovery
const AuthCard = ({type, view, previousView, open, leaving, onSwitch, onClose, onAuthenticated}: AuthCardProps) => {
    const {eyebrow, title, submitLabel} = AUTH_CONTENT[type];

    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [confirmPassword, setConfirmPassword] = useState<string>("");
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);
    const [submitting, setSubmitting] = useState<boolean>(false);
    const [message, setMessage] = useState<{kind: 'error' | 'success', text: string} | null>(null);

    const { isValid, errorMessage } = useValidatePassword(password);

    const switchTo = (next: View) => {
        setMessage(null);
        setShowPassword(false);
        setShowConfirmPassword(false);
        onSwitch(next);
    };

    const generateUsername = () => {
        const username = email.split("@")[0]
        return username;
    };

    const run = async (action: () => Promise<unknown>) => {
        setSubmitting(true);
        setMessage(null);

        try {
            await action();
            return true;
        } catch (error) {
            const text = getAuthErrorMessage(error);
            if (text) setMessage({kind: 'error', text});
            return false;
        } finally {
            setSubmitting(false);
        }
    };

    const checkRegistrationPassword = () => {
        const matchingPassword = password === confirmPassword
        if (!matchingPassword) {
            setMessage({kind: 'error', text: "Le password non coincidono."});
            return false;
        }

        const isValidPassword = isValid;
        if (!isValid) {
            setMessage({ kind: 'error', text: errorMessage ?? "" });
            return false;
        }

        return matchingPassword && isValidPassword;
    };

    const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (submitting) return;

        if (type === 'recover') {
            if (await run(() => passwordReset(email))) setMessage({kind: 'success', text: "Se l'indirizzo è registrato, riceverai un'email con le istruzioni per reimpostare la password."});
            return;
        }

        if (type === "register" && !checkRegistrationPassword()) return;

        const action = type === 'register' ? emailRegister : emailLogin;

        const ok = await run (async () => {
            await action(email, password);

            if (type === "register") {
                const username = generateUsername();

                try {
                    await updateUsername(username);
                } catch (error) {
                    console.error(`[ERROR] ${error}`)
                };
            };
        });

        if (ok) onAuthenticated();
    };

    const handleGoogleLogin = async () => {
        if (submitting) return;
        if (await run(googleLogin)) onAuthenticated();
    };

    return (
        <form
            inert={!open || leaving || view !== type}
            onSubmit={handleSubmit}
            style={CARD_BACKGROUND}
            className={`${CARD} ${cardClass(type, view, previousView)}`}
        >
            <span className="text-[10px] font-semibold uppercase tracking-[.2em] text-(--text)/60">{eyebrow}</span>
            <h2 className="mt-1 text-3xl font-bold leading-tight">{title}</h2>

            <div className={`${type === 'register' ? 'mt-4' : 'mt-5'} flex flex-col gap-2 text-xs font-semibold`}>
                <label>Email</label>
                <input
                    type="email"
                    placeholder="nome@esempio.it"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={FIELD_CLASS}
                    required
                />
            </div>

            {type !== 'recover' && (
                <div className="mt-4 flex flex-col gap-2 text-xs font-semibold">
                    <div className="flex items-center justify-between">
                        <label>Password</label>

                        {type === 'login' && (
                            <button
                                type="button"
                                onClick={() => switchTo('recover')}
                                className="cursor-pointer transition text-(--text)/60 hover:text-(--text)"
                            >
                                password dimenticata ?
                            </button>
                        )}
                    </div>

                    <div className="relative flex items-center w-full">
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
                            autoComplete={type === 'register' ? "new-password" : "current-password"}
                            minLength={type === 'register' ? 6 : undefined}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className={`${FIELD_CLASS} pr-12`}
                            required
                        />

                        <button
                            type="button"
                            aria-label={showPassword ? "Nascondi password" : "Mostra password"}
                            aria-pressed={showPassword}
                            className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer p-2 text-(--text)/60 transition hover:text-(--text)"
                            onMouseDown={(event) => event.preventDefault()}
                            onClick={() => setShowPassword((visible) => !visible)}
                        >
                            {showPassword ? <EyeOffIcon size={16} /> : <EyeIcon size={16} />}
                        </button>
                    </div>

                    {type === "register" && (
                        <div className="relative flex items-center w-full">
                            <div className="flex flex-col w-full gap-2">
                                <label>Conferma password</label>

                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    placeholder="••••••••"
                                    autoComplete="new-password"
                                    minLength={type === 'register' ? 6 : undefined}
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className={`${FIELD_CLASS} pr-12`}
                                    required
                                />
                            </div>

                            <button
                                type="button"
                                aria-label={showConfirmPassword ? "Nascondi password" : "Mostra password"}
                                aria-pressed={showConfirmPassword}
                                className="absolute right-2 top-1/2 -translate-y-1/3 cursor-pointer p-2 mt-2 text-(--text)/60 transition hover:text-(--text)"
                                onMouseDown={(event) => event.preventDefault()}
                                onClick={() => setShowConfirmPassword((visible) => !visible)}
                            >
                                {showConfirmPassword ? <EyeOffIcon size={16} /> : <EyeIcon size={16} />}
                            </button>
                        </div>
                    )}
                </div>
            )}

            {message && (
                <p
                    role={message.kind === 'error' ? 'alert' : 'status'}
                    className={`mt-3 text-xs leading-snug ${message.kind === 'error' ? 'text-red-400' : 'text-emerald-400'}`}
                >
                    {message.text}
                </p>
            )}

            <button type="submit" disabled={submitting} className="mt-4 cursor-pointer rounded-xl bg-(--accent) py-3 text-sm font-bold text-white shadow-[0_8px_30px_color-mix(in_srgb,var(--accent)_45%,transparent)] transition hover:brightness-110 disabled:cursor-wait disabled:opacity-60">
                {submitLabel}
            </button>

            {type !== 'recover' && (
                <>
                    <div className="my-3 flex items-center gap-3 text-xs text-(--text)/50">
                        <span className="h-px flex-1 bg-(--text)/10" />
                        oppure
                        <span className="h-px flex-1 bg-(--text)/10" />
                    </div>

                    <button
                        type="button"
                        className="cursor-pointer rounded-xl border border-(--text)/10 bg-(--text)/8 py-3 text-sm font-bold transition hover:bg-(--text)/12"
                        onClick={handleGoogleLogin}
                    >
                        Continua con Google
                    </button>
                </>
            )}

            <div className="mt-auto flex justify-between text-xs text-(--text)/60">
                {type === 'login' ? (
                    <>
                        <button type="button" onClick={onClose} className={FOOTER_LINK_CLASS}>← Indietro</button>
                        <button type="button" onClick={() => switchTo('register')} className={FOOTER_LINK_CLASS}>Registrati →</button>
                    </>
                ) : (
                    <button type="button" onClick={() => switchTo('login')} className={FOOTER_LINK_CLASS}>← Accedi</button>
                )}
            </div>
        </form>
    );
};

const LoginPage = () => {
    const [open, setOpen] = useState(false);
    const [view, setView] = useState<View>('login');
    const [previousView, setPreviousView] = useState<View | null>(null);
    const [leaving, setLeaving] = useState(false);

    const navigate = useNavigate();
    const leaveTimer = useRef<number | undefined>(undefined);

    // Read once: signing in here must not redirect before the exit animation
    const [alreadySignedIn] = useState(() => auth.currentUser !== null);

    useEffect(() => () => window.clearTimeout(leaveTimer.current), []);

    const switchView = (next: View) => {
        setPreviousView(view);
        setView(next);
    };

    const handleAuthenticated = () => {
        if (leaving) return;
        setLeaving(true);
        leaveTimer.current = window.setTimeout(
            () => navigateWithLogoFlight(navigate, '/'),
            prefersReducedMotion() ? 0 : LEAVE_HOLD_MS,
        );
    };

    if (alreadySignedIn) return <Navigate to="/" replace />;

    return (
        <div className="group fixed inset-0 overflow-hidden" data-open={open} style={{'--logo': LOGO_SIZE} as CSSProperties}>
            <div>
                <div className={`${SPOT_BASE} size-180 bg-red-700 opacity-85! -top-65 -left-35 max-sm:size-108 max-sm:top-[15%] max-sm:left-[17%]`} style={{animationDelay: '0.15s'}}/>
                <div className={`${SPOT_BASE} size-130 bg-purple-700 opacity-85! -top-55 right-35 max-sm:size-78 max-sm:top-[8%] max-sm:left-[77%]`} style={{animationDelay: '0.35s'}}/>
                <div className={`${SPOT_BASE} size-140 bg-emerald-700 opacity-85! -bottom-35 -right-20 max-sm:size-84 max-sm:top-[85%] max-sm:left-[87%]`} style={{animationDelay: '0.25s'}}/>
                <div className={`${SPOT_BASE} size-150 bg-amber-700 opacity-85! -bottom-75 left-15 max-sm:size-90 max-sm:top-[96%] max-sm:left-[29%]`} style={{animationDelay: '0.45s'}} />

                <div className={`${SPOT_BASE} size-250 bg-dcs-red opacity-15! top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-sm:size-150`} style={{animationDelay: '0.55s'}}/>
            </div>

            <div className="fixed inset-0 z-40 bg-(--bg)/50">
                <div
                    style={{fontSize: 'var(--logo)'}}
                    className={`${LOGO_WRAPPER_BASE} ${LOGO_WRAPPER_TRANSITION} ${leaving ? LOGO_WRAPPER_LEAVING : LOGO_WRAPPER_OPEN}`}
                >
                    <h1 className="sr-only">Dynamic CS</h1>

                    {/* Named only while leaving, so it can fly to the navbar */}
                    <div className={LOGO_ROW} style={{viewTransitionName: leaving ? LOGO_TRANSITION_NAME : undefined}}>
                        <Orbits className="size-[4.75em] scale-[.625] opacity-0 group-data-[open=true]:scale-100 group-data-[open=true]:opacity-100 group-data-[open=true]:delay-200" />

                        <div className={`relative top-[-0.06em] flex items-baseline transition-[top] duration-600 ${EASE} motion-reduce:transition-none group-data-[open=true]:top-0`}>
                            <span aria-hidden="true" className={`${D_LETTER_BASE} ${D_LETTER_OPEN}`}>
                                <Letter index={0}>D</Letter>
                            </span>

                            <span aria-hidden="true" className={`${YNAMIC_BASE} ${YNAMIC_OPEN}`}>
                                <Letter index={1}>y</Letter>
                                <Letter index={2}>n</Letter>
                                <Letter index={3}>a</Letter>
                                <Letter index={4}>m</Letter>
                                <Letter index={5}>i</Letter>
                                <Letter index={6}>c</Letter>
                            </span>
                        </div>

                        <span aria-hidden="true" className={`${LOGO_SPACER_BASE} ${LOGO_SPACER_OPEN}`} />

                        <span aria-hidden="true" className={CS_WRAP}>
                            <Letter index={7}>C</Letter>
                            <Letter index={8}>S</Letter>
                            <span className="animate-spot-grow" style={{animationDelay: '0.50s'}} >
                                <Orbits className="size-[2.9167em] group-data-[open=true]:scale-150 group-data-[open=true]:opacity-0" />
                            </span>
                        </span>
                    </div>
                </div>

                <button
                    type="button"
                    inert={open}
                    onClick={() => setOpen(true)}
                    className={`${CTA_BASE} ${CTA_TRANSITION} ${CTA_HIDDEN}`}
                    style={{animationDelay: '0.6s', animationDuration: '0.4s', animationFillMode: 'backwards'}}
                >
                    Accedi o Registrati
                </button>

                {/* Dropping the reveal classes on exit fades the cards out */}
                <div className={`${CARDS_WRAPPER_BASE} ${CARDS_WRAPPER_TRANSITION} ${leaving ? '' : CARDS_WRAPPER_REVEAL}`}>
                    <AuthCard type="login" view={view} previousView={previousView} open={open} leaving={leaving} onSwitch={switchView} onClose={() => setOpen(false)} onAuthenticated={handleAuthenticated} />
                    <AuthCard type="register" view={view} previousView={previousView} open={open} leaving={leaving} onSwitch={switchView} onClose={() => setOpen(false)} onAuthenticated={handleAuthenticated} />
                    <AuthCard type="recover" view={view} previousView={previousView} open={open} leaving={leaving} onSwitch={switchView} onClose={() => setOpen(false)} onAuthenticated={handleAuthenticated} />
                </div>
            </div>
        </div>
    );
};
export default LoginPage;
// #endregion
