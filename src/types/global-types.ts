import type {Timestamp} from "firebase/firestore";

// #region 
export type UserDoc = {
    username: string;
    avatar?: string; // URL https oppure data URL base64
    favoriteSystems: string[];
    createdAt: Timestamp;
};
// #endregion



// #region COMPONENTS AND ELEMENTS
export interface ActionLinkButton {
    id: string;
    label: string;
    icon?: React.ReactElement;
    destination: string;
    disabled?: boolean;
    function?: () => void | Promise<void>;
};
// #endregion
