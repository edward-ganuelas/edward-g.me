import { createTheme, setTheme } from '@eightrayedsun/iine';

const lightTheme = createTheme();
lightTheme.colors.text = '#1f2937';
lightTheme.colors.controlBorder = '#1f2937';
lightTheme.colors.inputBorder = '#1f2937';
lightTheme.colors.containerBorder = '#cbd5e1';
lightTheme.colors.selectedBorder = '#ff9900';
lightTheme.colors.surface = '#ffffff';
lightTheme.radius.container = '0.75rem';
lightTheme.typography.fontFamily = '"Questrial", sans-serif';

const darkTheme = createTheme();
darkTheme.colors.text = '#e6e4e4';
darkTheme.colors.controlBorder = '#94a3b8';
darkTheme.colors.inputBorder = '#94a3b8';
darkTheme.colors.containerBorder = '#20425b';
darkTheme.colors.selectedBorder = '#ff9900';
darkTheme.colors.surface = '#010617';
darkTheme.colors.badgeSurface = '#1e293b';
darkTheme.colors.badgeText = '#e6e4e4';
darkTheme.colors.alertSurface = '#082f49';
darkTheme.colors.alertText = '#e0f2fe';
darkTheme.colors.tooltipSurface = '#e6e4e4';
darkTheme.colors.tooltipText = '#010617';
darkTheme.colors.backdrop = 'rgb(1 6 23 / 0.75)';
darkTheme.radius.container = '0.75rem';
darkTheme.typography.fontFamily = '"Questrial", sans-serif';

export function getIineTheme(isDarkTheme) {
    return isDarkTheme ? darkTheme : lightTheme;
}

export function applyIineTheme(isDarkTheme) {
    setTheme(getIineTheme(isDarkTheme));
}
