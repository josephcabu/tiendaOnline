import { Provider } from 'react-redux';
import { store } from '../store';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './ThemeProvider';

export function AppProviders({ children }: { children: React.ReactNode }) {
    return (
        <Provider store={store}>
            <BrowserRouter>
                <ThemeProvider>{children}</ThemeProvider>
            </BrowserRouter>
        </Provider>
    );
}