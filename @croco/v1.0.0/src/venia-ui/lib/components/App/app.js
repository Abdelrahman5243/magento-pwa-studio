import React, { useCallback, useEffect, useRef } from 'react';
import { useIntl } from 'react-intl';
import { array, func, shape, string } from 'prop-types';

import { useToasts } from '@magento/peregrine';
import { useDelayedTransition } from '@magento/peregrine/lib/hooks/useDelayedTransition';
import { useApp } from '@magento/peregrine/lib/talons/App/useApp';

import globalCSS from '../../index.module.css';
import { HeadProvider, StoreTitle } from '../Head';
import Main from '../Main';
import Mask from '../Mask';
import Navigation from '../Navigation';
import Routes from '../Routes';
import ToastContainer from '../ToastContainer';
import Icon from '../Icon';
import CartNavigation from '../Navigation/Cart/cartNavigation';
import { useLocation } from 'react-router-dom';

import {
    AlertCircle as AlertCircleIcon,
    CloudOff as CloudOffIcon,
    Wifi as WifiIcon
} from 'react-feather';

const OnlineIcon = <Icon src={WifiIcon} attrs={{ width: 18 }} />;
const OfflineIcon = <Icon src={CloudOffIcon} attrs={{ width: 18 }} />;
const ErrorIcon = <Icon src={AlertCircleIcon} attrs={{ width: 18 }} />;

// const tagManagerArgs = {
//     gtmId: ''
// };

// const pixelId = '';

// const options = {
//     autoConfig: true,
//     debug: false
// };

// ReactPixel.init(pixelId, {}, options);

// ReactPixel.pageView();
// TagManager.initialize(tagManagerArgs);

const clearAllCaches = async () => {
    const isCleardCaches = localStorage.getItem('isCleardCaches') === 'true';
    if (isCleardCaches) return;
    try {
        const cacheNames = await caches.keys(); // Get all cache names
        window.console.log(
            '🚀 ~ $APP$ app.js:55 ~ clearAllCaches ~ cacheNames:',
            cacheNames
        );
        // Delete each cache
        cacheNames.forEach(async cacheName => {
            await caches.delete(cacheName);
            window.console.log(`$APP$ Cache ${cacheName} deleted`);
        });
        localStorage.setItem('isCleardCaches', 'true');
    } catch (error) {
        window.console.error('$APP$ Failed to clear caches:', error);
        localStorage.setItem('isCleardCaches', 'false');
    }
};

const App = props => {
    const { markErrorHandled, renderError, unhandledErrors } = props;
    const { formatMessage } = useIntl();
    const [, { addToast }] = useToasts();
    useDelayedTransition();

    const ERROR_MESSAGE = formatMessage({
        id: 'app.errorUnexpected',
        defaultMessage: 'Sorry! An unexpected error occurred.'
    });
    const location = useLocation();
    const lastTrackedPath = useRef(null);

    useEffect(() => {
        const page_url = location.pathname;

        if (lastTrackedPath.current === page_url) {
            return;
        }

        lastTrackedPath.current = page_url;

        const getCookie = name => {
            const match = document.cookie.match(
                new RegExp('(^| )' + name + '=([^;]+)')
            );
            return match ? decodeURIComponent(match[2]) : null;
        };

        const utmsource = getCookie('utmsource');
        const utmmedium = getCookie('utmmedium');
        const utmcampaign = getCookie('utmcampaign');

        const ref = document.referrer;
        const source = utmsource || (ref ? new URL(ref).hostname : 'Direct');
        const medium =
            utmmedium ||
            (ref
                ? ref.includes('google.')
                    ? 'Organic'
                    : ref.includes('facebook.') ||
                      ref.includes('instagram.') ||
                      ref.includes('twitter.')
                    ? 'Social'
                    : 'Referral'
                : 'None');

        
    }, []);
    const handleIsOffline = useCallback(() => {
        addToast({
            type: 'error',
            icon: OfflineIcon,
            message: formatMessage({
                id: 'app.errorOffline',
                defaultMessage:
                    'You are offline. Some features may be unavailable.'
            }),
            timeout: 3000
        });
    }, [addToast, formatMessage]);

    const handleIsOnline = useCallback(() => {
        addToast({
            type: 'info',
            icon: OnlineIcon,
            message: formatMessage({
                id: 'app.infoOnline',
                defaultMessage: 'You are online.'
            }),
            timeout: 3000
        });
    }, [addToast, formatMessage]);

    const handleError = useCallback(
        (error, id, loc, handleDismissError) => {
            const errorToastProps = {
                icon: ErrorIcon,
                message: `${ERROR_MESSAGE}\nDebug: ${id} ${loc}`,
                onDismiss: remove => {
                    handleDismissError();
                    remove();
                },
                timeout: 15000,
                type: 'error'
            };

            addToast(errorToastProps);
        },
        [ERROR_MESSAGE, addToast]
    );

    const talonProps = useApp({
        handleError,
        handleIsOffline,
        handleIsOnline,
        markErrorHandled,
        renderError,
        unhandledErrors
    });

    const { hasOverlay, handleCloseDrawer } = talonProps;

    if (renderError) {
        return (
            <HeadProvider>
                <StoreTitle />
                <Main isMasked={true} />
                <Mask isActive={true} />
                <ToastContainer />
            </HeadProvider>
        );
    }

    useEffect(() => clearAllCaches(), []);

    return (
        <HeadProvider>
            <StoreTitle />
            <Main isMasked={hasOverlay}>
                <Routes />
            </Main>
            <Mask
                isActive={hasOverlay}
                dismiss={handleCloseDrawer}
                data-cy="App-Mask-button"
            />
            <Navigation />
            <CartNavigation />
            <ToastContainer />
        </HeadProvider>
    );
};

App.propTypes = {
    markErrorHandled: func.isRequired,
    renderError: shape({
        stack: string
    }),
    unhandledErrors: array
};

App.globalCSS = globalCSS;

export default App;
