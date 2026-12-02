import type {Timestamp} from "firebase/firestore";

// #region 
type UserDoc = {
    username: string;
    avatar?: string; // URL https oppure data URL base64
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
