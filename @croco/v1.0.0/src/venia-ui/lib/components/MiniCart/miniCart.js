import React, { Fragment, useEffect, useState } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import {
    Lock as LockIcon,
    AlertCircle as AlertCircleIcon
} from 'react-feather';
import { bool, shape, string } from 'prop-types';

import { useScrollLock, Price, useToasts } from '@magento/peregrine';
import { useMiniCart } from '@magento/peregrine/lib/talons/MiniCart/useMiniCart';
import { useStyle } from '@magento/venia-ui/lib/classify';

import Button from '../Button';
import Icon from '../Icon';
import StockStatusMessage from '../StockStatusMessage';
import ProductList from './ProductList';
import defaultClasses from './miniCart.module.css';
import operations from './miniCart.gql';

/**
 * The MiniCart component shows a limited view of the user's cart.
 *
 * @param {Boolean} props.isOpen - Whether or not the MiniCart should be displayed.
 * @param {Function} props.setIsOpen - Function to toggle mini cart
 */
const MiniCart = React.forwardRef((props, ref) => {
    const { isOpen, setIsOpen } = props;

    // Prevent the page from scrolling in the background
    // when the MiniCart is open.
    useScrollLock(isOpen);

    const talonProps = useMiniCart({
        isOpen,
        setIsOpen,
        operations
    });

    const {
        closeMiniCart,
        errorMessage,
        handleEditCart,
        handleProceedToCheckout,
        handleRemoveItem,
        loading,
        productList,
        subTotal,
        totalQuantity,
        configurableThumbnailSource,
        storeUrlSuffix
    } = talonProps;

    const classes = useStyle(defaultClasses, props.classes);
    const rootClass = isOpen ? classes.root_open : classes.root_closed;
    const contentsClass = isOpen ? classes.contents_open : classes.contents;
    const quantityClassName = loading
        ? classes.quantity_loading
        : classes.quantity;
    const priceClassName = loading ? classes.price_loading : classes.price;

    const isCartEmpty = !(productList && productList.length);

    const [, { addToast }] = useToasts();

    const announceMiniCartCount = 'There are no items in your cart.';

    const { formatMessage } = useIntl();

    const miniCartTital = formatMessage({
        id: 'miniCart.tital',
        defaultMessage: 'Cart'
    });

    useEffect(() => {
        if (errorMessage) {
            addToast({
                type: 'error',
                icon: errorIcon,
                message: errorMessage,
                dismissable: true,
                timeout: 7000
            });
        }
    }, [addToast, errorMessage]);

    const header = subTotal ? (
        <Fragment>
            <div className={classes.stockStatusMessageContainer}>
                <StockStatusMessage cartItems={productList} />
            </div>
            <span data-cy="MiniCart-subtotalPrice" className={priceClassName}>
                <span data-cy="MiniCart-subtotalPriceLabel">
                    <FormattedMessage
                        id={'miniCart.subtotal'}
                        defaultMessage={'Total: '}
                    />
                </span>
                <div>
                    <Price
                        currencyCode={subTotal.currency}
                        value={subTotal.value}
                    />
                </div>
            </span>
        </Fragment>
    ) : null;

    const contents = isCartEmpty ? (
        <div className={classes.emptyCart}>
            <div className={classes.clothBtn}>
                <span>{miniCartTital}</span>
                <button
                    onClick={closeMiniCart}
                    aria-label={formatMessage({
                        id: 'miniCart.close',
                        defaultMessage: 'Close mini cart'
                    })}
                >
                    x
                </button>
            </div>
            <div
                className={classes.emptyMessage}
                data-cy="MiniCart-emptyMessage"
            >
                <div>
                    <FormattedMessage
                        id={'miniCart.emptyMessage'}
                        defaultMessage={'There are no items in your cart.'}
                    />
                </div>
                <div>
                    <span
                        hidden
                        role="status"
                        aria-hidden="false"
                        aria-live="polite"
                    >
                        {announceMiniCartCount}
                    </span>
                </div>
            </div>
        </div>
    ) : (
        <Fragment>
            <div className={classes.body} data-cy="MiniCart-body">
                <div className={classes.clothBtn}>
                    <span>{miniCartTital}</span>
                    <button
                        onClick={closeMiniCart}
                        aria-label={formatMessage({
                            id: 'miniCart.close',
                            defaultMessage: 'Close mini cart'
                        })}
                    >
                        x
                    </button>
                </div>
                <ProductList
                    items={productList}
                    loading={loading}
                    handleRemoveItem={handleRemoveItem}
                    closeMiniCart={closeMiniCart}
                    configurableThumbnailSource={configurableThumbnailSource}
                    storeUrlSuffix={storeUrlSuffix}
                    totalQuantity={totalQuantity}
                />
            </div>
            <div className={classes.footer}>
                <div className={classes.header}>{header}</div>
                <div className={classes.footerBtns}>
                    <Button
                        onClick={handleProceedToCheckout}
                        priority="high"
                        className={classes.checkoutButton}
                        disabled={loading || isCartEmpty}
                        data-cy="Minicart-checkoutButton"
                    >
                        <FormattedMessage
                            id={'miniCart.checkout'}
                            defaultMessage={'Complete Payment'}
                        />
                    </Button>
                    <Button
                        onClick={handleEditCart}
                        priority="high"
                        className={classes.editCartButton}
                        disabled={loading || isCartEmpty}
                        data-cy="Minicart-editCartButton"
                    >
                        <FormattedMessage
                            id={'miniCart.editCartButton'}
                            defaultMessage={'Go To Cart'}
                        />
                    </Button>
                </div>
            </div>
        </Fragment>
    );

    return (
        <aside className={rootClass} data-cy="MiniCart-root">
            <div ref={ref} className={contentsClass}>
                {contents}
            </div>
        </aside>
    );
});

export default MiniCart;

MiniCart.propTypes = {
    classes: shape({
        root: string,
        root_closed: string,
        root_open: string,
        contents: string,
        contents_open: string,
        header: string,
        body: string,
        footer: string,
        checkoutButton: string,
        editCartButton: string,
        emptyCart: string,
        emptyMessage: string,
        stockStatusMessageContainer: string
    }),
    isOpen: bool
};