import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from 'react-error-boundary';
import ThemeProvider from 'src/theme';
import FallbackComponent from './FallbackComponent';
import Layout from './layout';
import { Snackbar } from './snackbar';
// @mui
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import Router from 'src/routes/sections';

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  },
});

const MyApp = () => {
  console.log(import.meta.env, 'sss');
  return (
    // <ErrorBoundary FallbackComponent={FallbackComponent}>
    <QueryClientProvider client={queryClient}>
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <ThemeProvider>
          {/* <Layout /> */}
          <Router />

          <Snackbar />
        </ThemeProvider>
      </LocalizationProvider>
    </QueryClientProvider>
    // </ErrorBoundary>
  );
};
export default MyApp;
