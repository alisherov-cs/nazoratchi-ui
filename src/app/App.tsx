import { QueryClientProvider } from '@tanstack/react-query';
import { App as AntApp, ConfigProvider, theme as antdTheme } from 'antd';
import { BrowserRouter } from 'react-router-dom';
import { queryClient } from './queryClient';
import { AppRouter } from './router';
import { ThemeProvider, useTheme } from './theme';

function ThemedApp() {
  const { theme } = useTheme();

  const themeConfig = {
    algorithm: theme === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
    token: {
      colorPrimary: '#f97316',
      borderRadius: 14,
      colorBgBase: theme === 'dark' ? '#050b12' : '#ffffff',
      colorTextBase: theme === 'dark' ? 'rgba(255,255,255,0.92)' : 'rgba(17,24,39,0.96)',
      fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
    },
  };

  return (
    <ConfigProvider theme={themeConfig}>
      <AntApp>
        <QueryClientProvider client={queryClient}>
          <BrowserRouter>
            <AppRouter />
          </BrowserRouter>
        </QueryClientProvider>
      </AntApp>
    </ConfigProvider>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <ThemedApp />
    </ThemeProvider>
  );
}
