import React, { Children, useEffect, useRef, useState } from 'react';
import { useMegaMenu } from '@magento/peregrine/lib/talons/MegaMenu/useMegaMenu';
import { useStyle } from '@magento/venia-ui/lib/classify';
import { useStoreSwitcher } from '@magento/peregrine/lib/talons/Header/useStoreSwitcher';
import MegaMenuItem from './megaMenuItem';
import defaultClasses from './megaMenu.module.css';
import humburgerMenuIcon from './humburgerMenuIcon.svg';
import { FormattedMessage } from 'react-intl';
import { useLocation } from 'react-router-dom';

const MegaMenu = props => {
    const { pathname } = useLocation(); // detect route change (close menu when navigating)
    const mainNavRef = useRef(null); // ref for the main navigation container
    const { isArabicStore } = useStoreSwitcher(); // check if current store is Arabic
    
    // custom Peregrine hook for handling MegaMenu data and behaviors
    const {
        megaMenuData,
        activeCategoryId,
        subMenuState,
        disableFocus,
        handleSubMenuFocus,
        categoryUrlSuffix,
        handleNavigate,
        handleClickOutside
    } = useMegaMenu({ mainNavRef });

    const classes = useStyle(defaultClasses, props.classes); // merge default and custom CSS classes

    const [mainNavWidth, setMainNavWidth] = useState(0); // track nav width for submenu alignment
    const menuRef = useRef(null); // reference to the opened menu container
    const buttonRef = useRef(null); // reference to the hamburger button
    const [menuFlag, setMenuFlag] = useState(1); // 1 = closed, 0 = open
    const [hoveredLinkIndex, setHoveredLinkIndex] = useState(0); // track hovered menu item

    // Effect: track window resize to recalc nav width
    useEffect(() => {
        const handleResize = () => {
            const navWidth = mainNavRef.current
                ? mainNavRef.current.offsetWidth
                : null;

            setMainNavWidth(navWidth);
        };

        window.addEventListener('resize', handleResize);
        handleResize();

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    // Effect: lock body scroll when mobile menu is open
    useEffect(() => {
        const handleBodyScroll = () => {
            if (menuFlag === 0) {
                const scrollY = window.scrollY;
                document.body.style.overflow = 'hidden'; // disable scrolling
                document.body.style.top = `-${scrollY}px`; // keep page in same position
            } else {
                const scrollY =
                    parseInt(document.body.style.top || '0', 10) * -1;
                document.body.style.overflow = ''; // restore scroll
                document.body.style.top = '';
                window.scrollTo(0, scrollY); // return to previous scroll position
            }
        };

        handleBodyScroll();

        return () => {
            document.body.style.overflow = '';
            document.body.style.top = '';
        };
    }, [menuFlag]);

    // Effect: close menu if clicked outside menu or button
    useEffect(() => {
        const handleClickOutside = event => {
            if (
                menuRef.current &&
                !menuRef.current.contains(event.target) &&
                buttonRef.current &&
                !buttonRef.current.contains(event.target) &&
                menuFlag === 0
            ) {
                setMenuFlag(1); // close menu
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [menuFlag]);

    const toggleMenu = event => {
        event.stopPropagation(); // prevent click from triggering "outside click"
        setMenuFlag(prevFlag => (prevFlag === 0 ? 1 : 0)); // toggle menu state
    };

    const handleCloseMenu = () => setMenuFlag(1); // helper to close menu

    // Close menu automatically when navigating to a new route
    useEffect(() => {
        handleCloseMenu();
    }, [pathname]);

    const otherItems = []; // store secondary items (non-main menu entries)
    const items = megaMenuData?.children ? (
        <div className={classes.megaMenuItemsWrapper}>
            {Children.toArray(
                megaMenuData?.children.map((category, index) => {
                    if (category.include_in_menu) {
                        // category should be displayed in main menu
                        otherItems.push(
                            <MegaMenuItem
                                category={category}
                                activeCategoryId={activeCategoryId}
                                categoryUrlSuffix={categoryUrlSuffix}
                                mainNavWidth={mainNavWidth}
                                onNavigate={handleNavigate}
                                key={category.uid}
                                subMenuState={subMenuState}
                                disableFocus={disableFocus}
                                handleSubMenuFocus={handleSubMenuFocus}
                                handleClickOutside={handleClickOutside}
                                isOtherItems={true}
                                handleCloseMenu={handleCloseMenu}
                                index={index}
                                menuFlag={menuFlag}
                                setHoveredLinkIndex={setHoveredLinkIndex}
                                hoveredLinkIndex={hoveredLinkIndex}
                            />
                        );
                        return (
                            <MegaMenuItem
                                category={category}
                                activeCategoryId={activeCategoryId}
                                categoryUrlSuffix={categoryUrlSuffix}
                                mainNavWidth={mainNavWidth}
                                onNavigate={handleNavigate}
                                key={category.uid}
                                subMenuState={subMenuState}
                                disableFocus={disableFocus}
                                handleSubMenuFocus={handleSubMenuFocus}
                                handleClickOutside={handleClickOutside}
                                isOtherItems={false}
                                handleCloseMenu={handleCloseMenu}
                                setHoveredLinkIndex={setHoveredLinkIndex}
                                hoveredLinkIndex={hoveredLinkIndex}
                            />
                        );
                    } else {
                        // category not included in menu, push to otherItems
                        otherItems.push(
                            <MegaMenuItem
                                category={category}
                                activeCategoryId={activeCategoryId}
                                categoryUrlSuffix={categoryUrlSuffix}
                                mainNavWidth={mainNavWidth}
                                onNavigate={handleNavigate}
                                key={category.uid}
                                subMenuState={subMenuState}
                                disableFocus={disableFocus}
                                handleSubMenuFocus={handleSubMenuFocus}
                                handleClickOutside={handleClickOutside}
                                isOtherItems={true}
                                handleCloseMenu={handleCloseMenu}
                                index={index}
                                menuFlag={menuFlag}
                                setHoveredLinkIndex={setHoveredLinkIndex}
                                hoveredLinkIndex={hoveredLinkIndex}
                            />
                        );
                    }
                })
            )}
        </div>
    ) : null;

    return (
        <nav
            ref={mainNavRef}
            onFocus={handleSubMenuFocus}
            data-cy="MegaMenu-megaMenu"
            className={classes.megaMenu}
            role="navigation"
        >
            {/* Hamburger Button */}
            <button
                aria-label="Open MegaMenu"
                onClick={toggleMenu}
                className={`${
                    menuFlag === 1
                        ? classes.restMenu_open_btn
                        : classes.restMenu_close_btn
                } ${classes.humburgerMenuButton}`}
            >
                <span>
                    <img src={humburgerMenuIcon} alt="Humburger menu icon" />
                </span>
                <span>
                    <FormattedMessage
                        id="header.menuText"
                        defaultMessage="All"
                    />
                </span>
            </button>

            {/* Mobile overlay + menu drawer */}
            {!menuFlag && (
                <>
                    <div className={classes.overlay} onClick={toggleMenu} />
                    <div
                        className={`${classes.restMegaMenu} restMegaMenu`}
                        ref={menuRef} // reference for outside click detection
                    >
                        <div className={classes.otherItemsWrapper}>
                            <div>{otherItems}</div>
                        </div>
                    </div>
                </>
            )}

            {/* Desktop menu items */}
            {items}
        </nav>
    );
};

export default MegaMenu;
