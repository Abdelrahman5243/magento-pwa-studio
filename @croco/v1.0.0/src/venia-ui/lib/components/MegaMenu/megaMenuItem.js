import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import resourceUrl from '@magento/peregrine/lib/util/makeUrl';
import { useMegaMenuItem } from '@magento/peregrine/lib/talons/MegaMenu/useMegaMenuItem';
import { useStyle } from '../../classify';
import defaultClasses from './megaMenuItem.module.css';
import Submenu from './submenu';

/**
 * MegaMenuItem component displays a single item in the mega menu.
 *
 * @param {Object} props - The properties passed to this component.
 * @param {Object} props.category - The category data for this menu item.
 * @param {String} props.activeCategoryId - The uid of the active category.
 * @param {Number} props.mainNavWidth - The width of the main navigation, used for setting the min-width of the submenu.
 * @param {Function} props.onNavigate - Function to handle navigation when the link is clicked.
 */
const MegaMenuItem = (props) => {
    // Destructure props
    const {
        activeCategoryId,
        category,
        mainNavWidth,
        categoryUrlSuffix,
        subMenuState,
        disableFocus,
        onNavigate,
        handleSubMenuFocus,
        handleClickOutside,
        isOtherItems,
        handleCloseMenu,
        index,
        setHoveredLinkIndex,
        hoveredLinkIndex
    } = props;

    // Apply CSS styles using useStyle hook
    const classes = useStyle(defaultClasses, props.classes);

    // Generate the URL for this category
    const categoryUrl = resourceUrl(`/${category.url_path}${categoryUrlSuffix || ''}`);

    // Use the MegaMenuItem talon hook to handle item-specific logic
    const talonProps = useMegaMenuItem({
        category,
        activeCategoryId,
        subMenuState,
        disableFocus
    });

    const {
        isFocused,
        isActive,
        handleMenuItemFocus,
        handleCloseSubMenu,
        isMenuActive,
        handleKeyDown
    } = talonProps;

    // Determine the correct class to apply based on whether the menu item is active or hovered
    const megaMenuItemClassname =
        isMenuActive || hoveredLinkIndex === index
            ? classes.megaMenuItem_active
            : classes.megaMenuItem;

    // Check if the category has child items (sub-menu)
    const hasChildren = !!category.children.length;

    // Memoize the rendering of children to avoid unnecessary re-renders
    const children = useMemo(() => {
        return category.children.length ? (
            <Submenu
                key={category.id}
                isFocused={isFocused}
                subMenuState={subMenuState}
                items={category.children}
                mainNavWidth={mainNavWidth}
                handleCloseSubMenu={handleCloseSubMenu}
                categoryUrlSuffix={categoryUrlSuffix}
                onNavigate={onNavigate}
                isOtherItems={isOtherItems}
                handleCloseMenu={handleCloseMenu}
                index={index}
                hoveredLinkIndex={hoveredLinkIndex}
            />
        ) : null;
    }, [
        category,
        isFocused,
        mainNavWidth,
        subMenuState,
        handleCloseSubMenu,
        categoryUrlSuffix,
        onNavigate,
        hoveredLinkIndex
    ]);

    // If the category has children, add 'aria-label' for accessibility
    const linkAttributes = category.children.length
        ? {
              'aria-label': `Category: ${category.name}. ${category.children.length} sub-categories`
          }
        : {};

    // Handle adding the hovered index when the menu item is focused or hovered
    const handleAddFocusedIndexes = (index) => {
        if (hoveredLinkIndex === index || !isOtherItems) return;
        setHoveredLinkIndex(index);
    };

    // Handle removing the hovered index when the menu item is no longer focused or hovered
    const handleRemoveFocusedIndexes = (index) => {
        if (!isOtherItems) return;
        setHoveredLinkIndex(index);
    };

    return (
        <div
            // Apply styles and handle hover/focus events
            className={`${megaMenuItemClassname} ${classes.menuLink} ${hasChildren ? classes.hasChildren : ''}`}
            data-cy="MegaMenu-MegaMenuItem-megaMenuItem"
            onMouseEnter={() => {
                handleSubMenuFocus();
                handleMenuItemFocus();
                handleAddFocusedIndexes(index);
            }}
            onFocus={() => {
                handleSubMenuFocus();
                handleMenuItemFocus();
                handleAddFocusedIndexes(index);
            }}
            onTouchStart={() => {
                handleSubMenuFocus();
                handleMenuItemFocus();
                handleAddFocusedIndexes(index);
            }}
            onMouseLeave={(e) => {
                handleClickOutside(e);
                handleCloseSubMenu();
                handleRemoveFocusedIndexes(index);
            }}
            onTouchEnd={(e) => {
                handleClickOutside(e);
                handleCloseSubMenu();
                handleRemoveFocusedIndexes(index);
            }}
        >
            <Link
                {...linkAttributes}
                onKeyDown={handleKeyDown}
                className={`${isActive ? classes.megaMenuLinkActive : classes.megaMenuLink}`}
                data-cy="MegaMenu-MegaMenuItem-link"
                to={categoryUrl}
                onClick={() => {
                    onNavigate();
                    handleCloseMenu();
                }}
            >
                {category.name}
            </Link>
            {children}
        </div>
    );
};

export default MegaMenuItem;
