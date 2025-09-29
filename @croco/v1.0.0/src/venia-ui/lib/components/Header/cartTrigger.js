import React, { Fragment, Suspense } from 'react';
import { shape, string } from 'prop-types';
import { useIntl } from 'react-intl';

import { useCartTrigger } from '@magento/peregrine/lib/talons/Header/useCartTrigger';
import { useMiniCart } from '@magento/peregrine/lib/talons/MiniCart/useMiniCart';
import { useStyle } from '../../classify';
import defaultClasses from './cartTrigger.module.css';
import { GET_ITEM_COUNT_QUERY } from './cartTrigger.gql';
import cartIcon from './cart.svg';
import { useNavigationTrigger } from '../../../../peregrine/lib/talons/Cart/useNavigationTrigger';
import operations from '../MiniCart/miniCart.gql.js';



const CartTrigger = props => {
    const { handleOpenCartNavigation } = useNavigationTrigger();
    const {
        handleLinkClick,
        handleTriggerClick,
        itemCount,
        miniCartRef,
        miniCartIsOpen,
        hideCartTrigger,
        setMiniCartIsOpen,
        miniCartTriggerRef
    } = useCartTrigger({
        queries: {
            getItemCountQuery: GET_ITEM_COUNT_QUERY
        }
    });

    const talonProps = useMiniCart({
        operations
    });

    const {
        totalQuantity
    } = talonProps;

    const classes = useStyle(defaultClasses, props.classes);
    const { formatMessage } = useIntl();
    const buttonAriaLabel = formatMessage(
        {
            id: 'cartTrigger.ariaLabel',
            defaultMessage:
                'Toggle mini cart. You have {count} items in your cart.'
        },
        { count: itemCount }
    );
    const cartText = formatMessage({
        id: 'header.cart',
        defaultMessage: 'Cart'
    });
    const itemCountDisplay = totalQuantity > 99 ? '99+' : totalQuantity;

    const triggerClassName = miniCartIsOpen
        ? classes.triggerContainer_open
        : classes.triggerContainer;

    const maybeItemCounter = totalQuantity ? (
        <span
            className={`${classes.counter} ${classes.cartProductsNumbers}`}
            data-cy="CartTrigger-counter"
        >
            {itemCountDisplay}
        </span>
    ) : null;

    const cartTrigger = hideCartTrigger ? null : (
        // Because this button behaves differently on desktop and mobile
        // we render two buttons that differ only in their click handler
        // and control which one displays via CSS.
        <Fragment>
            <div className={triggerClassName} ref={miniCartTriggerRef}>
                <button
                    aria-expanded={miniCartIsOpen}
                    aria-label={buttonAriaLabel}
                    className={classes.trigger}
                    onClick={() => handleOpenCartNavigation()}
                    data-cy="CartTrigger-trigger"
                >
                    <img src={cartIcon} alt="cart-icon" />
                    <span>{cartText}</span>
                    {maybeItemCounter}
                </button>
            </div>
            <button
                aria-expanded={miniCartIsOpen}
                aria-label={buttonAriaLabel}
                className={classes.link}
                onClick={handleLinkClick}
            >
                <img src={cartIcon} alt="cart-icon" />
                {maybeItemCounter}
            </button>
            {/* <Suspense fallback={null}>
                <MiniCart
                    isOpen={miniCartIsOpen}
                    setIsOpen={setMiniCartIsOpen}
                    ref={miniCartRef}
                />
            </Suspense> */}
        </Fragment>
    );

    return cartTrigger;
};

export default CartTrigger;

CartTrigger.propTypes = {
    classes: shape({
        counter: string,
        link: string,
        openIndicator: string,
        root: string,
        trigger: string,
        triggerContainer: string
    })
};
