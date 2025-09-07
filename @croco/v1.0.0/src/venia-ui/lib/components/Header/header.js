import React, {
    useEffect,
    useState,
    Fragment,
} from 'react';
import { shape, string } from 'prop-types';
import { Link, useLocation } from 'react-router-dom';

import Logo from '../Logo';
import AccountTrigger from './accountTrigger';
import CartTrigger from './cartTrigger';
import OnlineIndicator from './onlineIndicator';
import { useHeader } from '@magento/peregrine/lib/talons/Header/useHeader';
import resourceUrl from '@magento/peregrine/lib/util/makeUrl';
import TopMenu from "./topMenu"

import { useStyle } from '../../classify';
import defaultClasses from './header.module.css';
import MegaMenu from '../MegaMenu';
import { useIntl } from 'react-intl';
import SearchBar from '../SearchBar';
import { useWindowSize } from '@magento/peregrine';

const Header = props => {
    const { pathname } = useLocation();
    const { hasBeenOffline, isOnline, isSearchOpen, searchRef } = useHeader();

    const classes = useStyle(defaultClasses, props.classes);
    const rootClass = isSearchOpen ? classes.open : classes.closed;
    const { innerWidth } = useWindowSize();
    const isDesktop = innerWidth > 992;
    const isCategoriesPage = !isDesktop && pathname === '/categories';
    const isCheckoutPage = pathname === '/checkout';

    const { formatMessage } = useIntl();
    const title = formatMessage({
        id: 'logo.title',
        defaultMessage: 'Alsannat'
    });
    const comparisonText = formatMessage({
        id: 'header.comparison',
        defaultMessage: 'Comparison List'
    });
    const searchPlaceHolderText = formatMessage({
        id: 'header.searchPlaceHolder',
        defaultMessage: "What's on your mind?"
    });
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const headerClass = `${rootClass} ${isScrolled ? 'scrolling' : ''}`;

    return (
        <Fragment>
            <div className={classes.switchersContainer}>
                <div className={classes.switchers} data-cy="Header-switchers">
                    <TopMenu />
                </div>
            </div>
            <div className={headerClass}>
                <header className={rootClass} data-cy="Header-root">
                    <div className={classes.toolbarContainer}>
                        <div
                            className={`${classes.toolbar} ${
                                isCheckoutPage ? classes.isCheckoutPage : ''
                            }`}
                        >
                            {isDesktop && (
                                <>
                                    <Link
                                        aria-label={title}
                                        to={resourceUrl('/')}
                                        className={classes.logoContainer}
                                        data-cy="Header-logoContainer"
                                    >
                                        <Logo
                                            classes={{ logo: classes.logo }}
                                        />
                                    </Link>
                                    <div className={classes.searchWrapper}>
                                        <SearchBar
                                            isOpen={true}
                                            ref={searchRef}
                                            placeholder={searchPlaceHolderText}
                                        />
                                    </div>
                                    <div className={classes.secondaryActions}>
                                        {/* <Link
                                    to="/comparison-list"
                                    className={classes.comparison}
                                >
                                    <img
                                        src={comparisonIcon}
                                        alt="comparison-icon"
                                    />
                                    <span>{comparisonText}</span>
                                    {!!items.length && (
                                        <span>
                                            {items.length <= 3
                                                ? items.length
                                                : 3}
                                        </span>
                                    )}
                                </Link> */}
                                        <AccountTrigger />
                                        {!isCheckoutPage && <CartTrigger />}
                                    </div>
                                </>
                            )}
                            {!isDesktop && (
                                <>
                                    <Link
                                        aria-label={title}
                                        to={resourceUrl('/')}
                                        className={classes.mobileLogoContainer}
                                        data-cy="Header-logoContainer"
                                    >
                                        <Logo
                                            classes={{ logo: classes.logo }}
                                            isDesktop={isDesktop}
                                        />
                                    </Link>
                                    <div
                                        className={classes.mobileSearchWrapper}
                                    >
                                        <SearchBar
                                            isOpen={true}
                                            ref={searchRef}
                                            placeholder={searchPlaceHolderText}
                                        />
                                    </div>
                                    <Link to="/wishlist">
                                        
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                    <div
                        className={`${classes.megaMenuContainer} ${
                            isCategoriesPage ? classes.categoriesPage : ''
                        }`}
                    >
                        <MegaMenu />
                    </div>
                    {/* <PageLoadingIndicator absolute /> */}
                </header>
            </div>
            <OnlineIndicator
                hasBeenOffline={hasBeenOffline}
                isOnline={isOnline}
            />
        </Fragment>
    );
};

Header.propTypes = {
    classes: shape({
        closed: string,
        logo: string,
        open: string,
        primaryActions: string,
        secondaryActions: string,
        toolbar: string,
        switchers: string,
        switchersContainer: string
    })
};

export default Header;
