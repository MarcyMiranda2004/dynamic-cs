import {useState} from "react";
import {DownloadIcon, MonitorIcon, MoonIcon, RefreshCwIcon, SunIcon, Trash2Icon, UploadIcon} from "lucide-react";
import SegmentControl, {type SegmentOption} from "@/components/common/elements/SegmentControl";
import {setThemePreference, useThemePreference, type ThemePreference} from "@/components/common/theme/themePreference";
import Badge from "@/components/common/glass/Badge";
import PageHeader from "@/components/common/glass/PageHeader";
import SettingRow from "@/components/settings/SettingRow";
import SettingsSection from "@/components/settings/SettingsSection";
import ToggleSwitch from "@/components/settings/ToggleSwitch";

const THEME_OPTIONS: SegmentOption<ThemePreference>[] = [
    {value: "light", label: "Chiaro", icon: <SunIcon size={16} />},
    {value: "dark", label: "Scuro", icon: <MoonIcon size={16} />},
    {value: "system", label: "Sistema", icon: <MonitorIcon size={16} />},
];

const SettingsPage = () => {
    const theme = useThemePreference();
    const [compact, setCompact] = useState(false);
    const [autoSync, setAutoSync] = useState(true);

    return (
        <div className="dcs-page [--page-max:64rem]">
            <PageHeader eyebrow="Preferenze" title="Impostazioni" />

            <div className="dcs-page-body">
                <div className="grid gap-6 sm:gap-8">
                    <SettingsSection title="Aspetto">
                        <SettingRow title="Tema" description="Scegli se usare il tema chiaro, quello scuro o quello del sistema">
                            <div className="w-full sm:w-auto [&>div]:w-full sm:[&>div]:w-auto [&_button]:flex-1 [&_button]:justify-center [&_button]:px-2 sm:[&_button]:flex-none sm:[&_button]:px-4">
                                <SegmentControl label="Tema" options={THEME_OPTIONS} value={theme} onChange={setThemePreference} />
                            </div>
                        </SettingRow>

                        <SettingRow inline title="Interfaccia compatta" description="Riduce gli spazi per mostrare più contenuti">
                            <ToggleSwitch label="Interfaccia compatta" checked={compact} onChange={setCompact} />
                        </SettingRow>
                    </SettingsSection>

                    <SettingsSection title="Sincronizzazione">
                        <SettingRow
                            inline
                            title="Sincronizzazione automatica"
                            description="Salva le modifiche sul cloud appena torni online"
                        >
                            <ToggleSwitch label="Sincronizzazione automatica" checked={autoSync} onChange={setAutoSync} />
                        </SettingRow>

                        <SettingRow title="Stato">
                            <Badge color="#b6f26b" dot>
                                Tutto sincronizzato
                            </Badge>
                            <button type="button" className="dcs-btn dcs-btn-ghost">
                                <RefreshCwIcon size={16} aria-hidden="true" />
                                Sincronizza ora
                            </button>
                        </SettingRow>
                    </SettingsSection>

                    <SettingsSection title="Dati">
                        <SettingRow title="Esporta personaggi" description="Scarica tutte le schede in formato JSON">
                            <button type="button" className="dcs-btn dcs-btn-ghost">
                                <DownloadIcon size={16} aria-hidden="true" />
                                Esporta
                            </button>
                        </SettingRow>

                        <SettingRow title="Importa personaggio" description="Carica un file JSON esportato in precedenza">
                            <button type="button" className="dcs-btn dcs-btn-ghost">
                                <UploadIcon size={16} aria-hidden="true" />
                                Importa
                            </button>
                        </SettingRow>
                    </SettingsSection>

                    <SettingsSection title="Zona pericolosa" accent="#ff4d6d">
                        <SettingRow
                            title="Elimina account"
                            description="Rimuove definitivamente account e personaggi. L'azione non può essere annullata."
                        >
                            <button
                                type="button"
                                className="dcs-btn border-red-500/40 bg-red-500/10 text-red-500 hover:bg-red-500/20"
                            >
                                <Trash2Icon size={16} aria-hidden="true" />
                                Elimina
                            </button>
                        </SettingRow>
                    </SettingsSection>
                </div>
            </div>
        </div>
    );
};
export default SettingsPage;
