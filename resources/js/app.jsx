import './bootstrap';
import '../css/app.css';

import { createRoot } from 'react-dom/client';
import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { CartProvider } from './Contexts/CartContext';
import { CompareProvider } from './Contexts/CompareContext';

const appName = import.meta.env.VITE_APP_NAME || 'NetMarket';

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: (name) => resolvePageComponent(`./Pages/${name}.jsx`, import.meta.glob('./Pages/**/*.jsx')),
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(
            <App {...props}>
                {({ Component, props: pageProps, key }) => (
                    <CartProvider>
                        <CompareProvider>
                            <div key={key} className="animate-page-enter">
                                <Component {...pageProps} />
                            </div>
                        </CompareProvider>
                    </CartProvider>
                )}
            </App>
        );
    },
    progress: {
        color: '#0EA5E9', 
        showSpinner: true,
    },
});