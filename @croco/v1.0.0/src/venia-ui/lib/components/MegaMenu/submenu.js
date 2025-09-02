import React, { Children } from 'react';
import PropTypes from 'prop-types';

import { useSubMenu } from '@magento/peregrine/lib/talons/MegaMenu/useSubMenu';

import { useStyle } from '../../classify';
import defaultClasses from './submenu.module.css';
import SubmenuColumn from './submenuColumn';

/**
 * The Submenu component displays submenu in mega menu
 *
 * @param {array} props.items - categories to display
 * @param {int} props.mainNavWidth - width of the main nav. It's used for setting min-width of the submenu
 * @param {function} props.onNavigate - function called when clicking on Link
 */
const Submenu = props => {
    const {
        items,
        isFocused,
        subMenuState,
        handleCloseSubMenu,
        categoryUrlSuffix,
        onNavigate,
        isOtherItems,
        index,
        hoveredLinkIndex,
        handleCloseMenu
    } = props;

    const classes = useStyle(defaultClasses, props.classes);

    const talonProps = useSubMenu({
        isFocused,
        subMenuState,
        handleCloseSubMenu
    });

    const { isSubMenuActive } = talonProps;

    const subMenuClassname =
        isSubMenuActive || hoveredLinkIndex === index
            ? classes.submenu_active
            : classes.submenu_inactive;

    const subMenus = Children.toArray(
        items.map((category, index) => {
            const keyboardProps =
                index === items.length - 1 ? talonProps.keyboardProps : {};
            return (
                <SubmenuColumn
                    index={index}
                    keyboardProps={keyboardProps}
                    key={category.uid}
                    category={category}
                    categoryUrlSuffix={categoryUrlSuffix}
                    onNavigate={onNavigate}
                    handleCloseMenu={handleCloseMenu}
                    handleCloseSubMenu={handleCloseSubMenu}
                />
            );
        })
    );

    const getColumnCount = () => {
        if (items.length <= 4) return items.length;
        if (items.length <= 6) return 3;
        return 4;
    };

    return (
        <div className={subMenuClassname} data-isotheritems={isOtherItems}>
            <ul
                className={classes.submenuItems}
                style={{
                    '--columns': `${getColumnCount()}`
                }}
            >
                {subMenus}
            </ul>
        </div>
    );
};

export default Submenu;

Submenu.propTypes = {
    items: PropTypes.arrayOf(
        PropTypes.shape({
            children: PropTypes.array.isRequired,
            uid: PropTypes.string.isRequired,
            include_in_menu: PropTypes.number.isRequired,
            isActive: PropTypes.bool,
            name: PropTypes.string.isRequired,
            path: PropTypes.array,
            position: PropTypes.number.isRequired,
            url_path: PropTypes.string.isRequired
        })
    ).isRequired,
    mainNavWidth: PropTypes.number.isRequired,
    categoryUrlSuffix: PropTypes.string,
    onNavigate: PropTypes.func.isRequired,
    handleCloseSubMenu: PropTypes.func.isRequired
};
