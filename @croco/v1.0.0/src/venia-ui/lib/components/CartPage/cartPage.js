import React, { useEffect } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import { Check } from 'react-feather';
import { useCartPage } from '@magento/peregrine/lib/talons/CartPage/useCartPage';
import { useStyle } from '@magento/venia-ui/lib/classify';
import { useToasts } from '@magento/peregrine';
import emptyCartImg from './emptycart.svg';
import Icon from '../Icon';
import { StoreTitle } from '../Head';
import { fullPageLoadingIndicator } from '../LoadingIndicator';
import StockStatusMessage from '../StockStatusMessage';
import PriceAdjustments from './PriceAdjustments';
import PriceSummary from './PriceSummary';
import ProductListing from './ProductListing';
import defaultClasses from './cartPage.module.css';
import { Link } from 'react-router-dom';

const CheckIcon = <Icon size={20} src={Check} />;

const CartPage = props => {
    const talonProps = useCartPage();

    const {
        cartItems,
        hasItems,
        isCartUpdating,
        fetchCartDetails,
        onAddToWishlistSuccess,
        setIsCartUpdating,
        shouldShowLoadingIndicator,
        wishlistSuccessProps
    } = talonProps;

    console.log('hasItems :', hasItems);

    const classes = useStyle(defaultClasses, props.classes);
    const { formatMessage } = useIntl();
    const [, { addToast }] = useToasts();

    useEffect(() => {
        if (wishlistSuccessProps) {
            addToast({ ...wishlistSuccessProps, icon: CheckIcon });
        }
    }, [addToast, wishlistSuccessProps]);

    if (shouldShowLoadingIndicator) {
        return fullPageLoadingIndicator;
    }

    const productListing = (
        <ProductListing
            onAddToWishlistSuccess={onAddToWishlistSuccess}
            setIsCartUpdating={setIsCartUpdating}
            fetchCartDetails={fetchCartDetails}
        />
    );

    const priceAdjustments = true ? (
        <PriceAdjustments setIsCartUpdating={setIsCartUpdating} />
    ) : null;

    const priceSummary = true ? (
        <PriceSummary isUpdating={isCartUpdating} />
    ) : null;

    return (
        <>
            {hasItems ? (
                <div className={classes.root} data-cy="CartPage-root">
                    <StoreTitle>
                        {formatMessage({
                            id: 'cartPage.title',
                            defaultMessage: 'Cart'
                        })}
                    </StoreTitle>
                    <div className={classes.heading_container}>
                        <h1
                            aria-live="polite"
                            data-cy="CartPage-heading"
                            className={classes.heading}
                        >
                            <FormattedMessage
                                id={'cartPage.heading'}
                                defaultMessage={'Cart'}
                            />
                        </h1>
                        <div className={classes.stockStatusMessageContainer}>
                            <StockStatusMessage cartItems={cartItems} />
                        </div>
                    </div>
                    <div className={classes.body}>
                        <div className={classes.items_container}>
                            {productListing}
                        </div>
                        <div className={classes.price_adjustments_container}>
                            {priceAdjustments}
                            {/* <div className={classes.summary_container}> */}
                            {/* <div className={classes.summary_contents}> */}
                            {priceSummary}
                            {/* </div> */}
                            {/* </div> */}
                        </div>
                    </div>
                </div>
            ) : (
                <div className={classes.emptyCartContainer}>
                    <div className={classes.emptyCartContent}>
                        <div className={classes.emptyCartTitle}>
                            <FormattedMessage
                                id={'cartPage.emptyShopping'}
                                defaultMessage={
                                    'Your cart is empty. Start shopping!'
                                }
                            />
                        </div>
                        <div>
                            <img src={emptyCartImg} alt="emptyCartImg" />
                        </div>
                        <Link to="/" className={classes.emptyLinkButton}>
                            <FormattedMessage
                                id={'cartPage.ContinueShopping'}
                                defaultMessage={'Continue Shopping'}
                            />
                        </Link>
                    </div>
                </div>
            )}
        </>
    );
};

export default CartPage;
