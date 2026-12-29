import type {Timestamp} from "firebase/firestore";

// #region Firestore documents
export type UserDoc = {
    username: string;
    avatar?: string; // https URL or base64 data URL
    favoriteSystems: string[];
    createdAt: Timestamp;
};
// #endregion

// #region Components and elements
export interface ActionLinkButton {
    id: string;
    label: string;
    icon?: React.ReactElement;
    destination: string;
    disabled?: boolean;
    function?: () => void | Promise<void>;
};
// #endregion
