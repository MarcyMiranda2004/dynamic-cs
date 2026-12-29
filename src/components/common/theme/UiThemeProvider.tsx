import type {ReactNode} from 'react'
import {UiThemeContext} from '@/components/common/theme/uiTheme'

interface UiThemeProviderProps {
    theme: string;
    children: ReactNode;
};

// Wraps a sheet: the theme class sets the ui-* tokens used by common components
const UiThemeProvider = ({theme, children}: UiThemeProviderProps) => (
    <UiThemeContext value={theme}>
        <div className={`contents ${theme}`}>
            {children}
        </div>
    </UiThemeContext>
);
export default UiThemeProvider;
