import merge from 'lodash/merge';
import { useMemo } from 'react';
// @mui
import CssBaseline from '@mui/material/CssBaseline';
import { createTheme, ThemeProvider as MuiThemeProvider, ThemeOptions } from '@mui/material/styles';
// locales
// import { useLocales } from 'src/locales';
// components
// import { useSettingsContext } from 'src/components/settings';
// system
import { palette, PRIMARY, SECONDARY } from './palette';
import { shadows } from './shadows';
import { typography } from './typography';
import { customShadows } from './custom-shadows';
import { componentsOverrides } from './overrides';
// options
import { presets } from './options/presets';
import { darkMode } from './options/dark-mode';
import { contrast } from './options/contrast';
import { TYPE } from 'src/constant';
// import { mockParamsLixil } from 'src/components/layout';
// import { mockParamsLixil } from 'src/components/layout';

// ----------------------------------------------------------------------

type Props = {
    children: React.ReactNode;
};

const LIXIL = {
    primary: '#13488d',
    secondary: '#73dbf4'
};

const VNM = {
    primary: '#0213B0'
};

const HZL = {
    primary: '#cb120a'
};

export default function ThemeProvider({ children }: Props) {
    // const locationPath = new URLSearchParams(mockParamsLixil);
    const locationPath = new URLSearchParams(location.search);

    const type = locationPath.get('type');

    const isVinamilk = type === TYPE.VINAMILK;
    const isLixil = type === TYPE.LIXIL;
    const isHzl = type === TYPE.HZL;

    const primaryFont = 'Public Sans, sans-serif';
    const vinamilkFont = 'VNMSansStd, sans-serif';
    const lixilFont = 'LixilSans-Light, sans-serif';

    const baseOption = useMemo(
        () => ({
            palette: {
                ...palette('light'),
                primary: {
                    ...PRIMARY,
                    main: (isVinamilk && VNM.primary) || (isLixil && LIXIL.primary) || (isHzl && HZL.primary) || PRIMARY.main
                },
                secondary: { ...SECONDARY, main: (isLixil && LIXIL.secondary) || SECONDARY.main }
            },
            shadows: shadows('light'),
            customShadows: customShadows('light'),
            typography: {
                ...typography,
                fontFamily: (isVinamilk && vinamilkFont) || (isLixil && lixilFont) || primaryFont
            },
            shape: { borderRadius: 8 }
        }),

        []
    );

    const memoizedValue = useMemo(
        () =>
            merge(
                // Base
                baseOption
            ),
        [baseOption]
    );

    const theme = createTheme(memoizedValue as ThemeOptions);

    theme.components = componentsOverrides(theme);

    // const themeWithLocale = useMemo(
    //   () => createTheme(theme, currentLang.systemValue),
    //   [currentLang.systemValue, theme]
    // );

    return (
        <MuiThemeProvider theme={theme}>
            <CssBaseline />
            {children}
        </MuiThemeProvider>
    );
}
