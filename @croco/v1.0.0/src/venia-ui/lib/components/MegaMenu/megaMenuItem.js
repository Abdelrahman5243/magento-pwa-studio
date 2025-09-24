import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

import resourceUrl from '@magento/peregrine/lib/util/makeUrl';
import { useMegaMenuItem } from '@magento/peregrine/lib/talons/MegaMenu/useMegaMenuItem';

import { useStyle } from '../../classify';
import defaultClasses from './megaMenuItem.module.css';
import Submenu from './submenu';

/**
 * The MegaMenuItem component displays mega menu item
 *
 * @param {MegaMenuCategory} props.category
 * @param {String} props.activeCategoryId - uid of active category
 * @param {int} props.mainNavWidth - width of the main nav. It's used for setting min-width of the submenu
 * @param {function} props.onNavigate - function called when clicking on Link
 */
const MegaMenuItem = props => {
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

    const classes = useStyle(defaultClasses, props.classes);
    const categoryUrl = resourceUrl(
        `/${category.url_path}${categoryUrlSuffix || ''}`
    );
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

    const megaMenuItemClassname =
        isMenuActive || hoveredLinkIndex === index
            ? classes.megaMenuItem_active
            : classes.megaMenuItem;

    const hasChildren = !!category.children.length;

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

    const linkAttributes = category.children.length
        ? {
              'aria-label': `Category: ${category.name}. ${
                  category.children.length
              } sub-categories`
          }
        : {};

    const handleAddFocusedIndexes = index => {
        if (hoveredLinkIndex === index || !isOtherItems) return;
        setHoveredLinkIndex(index);
    };

    const handleRemoveFocusedIndexes = index => {
        if (!isOtherItems) return;
        setHoveredLinkIndex(index);
    };

    return (
        <div
            className={`${megaMenuItemClassname} ${classes.menuLink} ${
                hasChildren ? classes.hasChildren : ''
            }`}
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
            onMouseLeave={e => {
                handleClickOutside(e);
                handleCloseSubMenu();
                handleRemoveFocusedIndexes(index);
            }}
            onTouchEnd={e => {
                handleClickOutside(e);
                handleCloseSubMenu();
                handleRemoveFocusedIndexes(index);
            }}
        >
            <Link
                {...linkAttributes}
                onKeyDown={handleKeyDown}
                className={`${
                    isActive ? classes.megaMenuLinkActive : classes.megaMenuLink
                }`}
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

MegaMenuItem.propTypes = {
    category: PropTypes.shape({
        children: PropTypes.array,
        uid: PropTypes.string.isRequired,
        include_in_menu: PropTypes.number,
        isActive: PropTypes.bool,
        name: PropTypes.string.isRequired,
        path: PropTypes.array,
        position: PropTypes.number.isRequired,
        url_path: PropTypes.string.isRequired
    }).isRequired,
    activeCategoryId: PropTypes.string,
    mainNavWidth: PropTypes.number.isRequired,
    categoryUrlSuffix: PropTypes.string,
    onNavigate: PropTypes.func.isRequired,
    handleSubMenuFocus: PropTypes.func.isRequired,
    handleClickOutside: PropTypes.func.isRequired,
    isOtherItems: PropTypes.bool.isRequired
};
