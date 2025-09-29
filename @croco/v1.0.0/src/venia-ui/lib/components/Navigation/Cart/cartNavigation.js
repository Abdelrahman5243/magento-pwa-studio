import React, { Fragment, Suspense } from 'react';
import { shape, string } from 'prop-types';
import { useCartNavigation } from '../../../../../peregrine/lib/talons/Cart/useCartNavigation';
import { Link } from 'react-router-dom';

import { useStyle } from '../../../classify';
import LoadingIndicator from '../../LoadingIndicator';
import NavHeader from './navHeader';
import defaultClasses from './cartNavigation.module.css';
import { FocusScope } from 'react-aria';
import { Portal } from '../../Portal';
import { useCartTrigger } from '@magento/peregrine/lib/talons/Header/useCartTrigger';
import { GET_ITEM_COUNT_QUERY } from './cartTrigger.gql';
import operations from './miniCart.gql';
import { useMiniCart } from '@magento/peregrine/lib/talons/MiniCart/useMiniCart';
import Icon from '../../Icon';
import { Lock as LockIcon } from 'react-feather';
import Button from '../../Button';
import { FormattedMessage } from 'react-intl';
import StockStatusMessage from '../../StockStatusMessage';
import { Price } from '@magento/peregrine';
import ProductListing from '../../CartPage/ProductListing';
import { useCartPage } from '@magento/peregrine/lib/talons/CartPage/useCartPage';

const AuthModal = React.lazy(() => import('../../AuthModal'));

const CartNavigation = props => {
    const talonPropsTwo = useCartPage();

    const {
        fetchCartDetails,
        onAddToWishlistSuccess,
        setIsCartUpdating
    } = talonPropsTwo;

    const {
        handleBack,
        handleClose,
        hasModal,
        isOpen,
        isTopLevel,
        showCreateAccount,
        showForgotPassword,
        showMainMenu,
        showMyAccount,
        showSignIn,
        view
    } = useCartNavigation();

    const { miniCartIsOpen, setMiniCartIsOpen } = useCartTrigger({
        queries: {
            getItemCountQuery: GET_ITEM_COUNT_QUERY
        }
    });

    const talonProps = useMiniCart({
        isOpen: miniCartIsOpen,
        setIsOpen: setMiniCartIsOpen,
        operations
    });

    const {
        handleProceedToCheckout,
        loading,
        productList,
        subTotal,
    } = talonProps;

    const classes = useStyle(defaultClasses, props.classes);

    const announceMiniCartCount = 'There are no items in your cart.';

    const isCartEmpty = !(productList && productList.length);

    const priceClassName = loading ? classes.price_loading : classes.price;

    const cartTotal = subTotal ? (
        <Fragment>
            <span data-cy="MiniCart-subtotalPrice" className={priceClassName}>
                <span
                    className={classes.miniCartTotal}
                    data-cy="MiniCart-subtotalPriceLabel"
                >
                    <span>
                        <FormattedMessage
                            id={'miniCart.subtotal'}
                            defaultMessage={'Total: '}
                        />
                    </span>
                    <span className={classes.miniCartDescription}>
                        <FormattedMessage
                            id={'miniCart.description'}
                            defaultMessage={'Includes VAT'}
                        />
                    </span>
                </span>
                <span>
                    <Price
                        currencyCode={subTotal.currency}
                        value={subTotal.value}
                    />
                </span>
            </span>
        </Fragment>
    ) : null;

    const contents = isCartEmpty ? (
        <div className={classes.emptyCart}>
            <div
                className={classes.emptyMessage}
                data-cy="MiniCart-emptyMessage"
            >
                <FormattedMessage
                    id={'miniCart.emptyMessage'}
                    defaultMessage={'There are no items in your cart.'}
                />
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
    ) : (
        <Fragment>
            <ProductListing
                onAddToWishlistSuccess={onAddToWishlistSuccess}
                setIsCartUpdating={setIsCartUpdating}
                fetchCartDetails={fetchCartDetails}
                isHeaderMiniCart={true}
                handleClose={handleClose}
            />
        </Fragment>
    );

    const rootClassName = isOpen ? classes.root_open : classes.root;
    const modalClassName = hasModal ? classes.modal_open : classes.modal;
    const bodyClassName = hasModal ? classes.body_masked : classes.body;

    // Lazy load the auth modal because it may not be needed.
    const authModal = hasModal ? (
        <Suspense fallback={<LoadingIndicator />}>
            <AuthModal
                closeDrawer={handleClose}
                showCreateAccount={showCreateAccount}
                showForgotPassword={showForgotPassword}
                showMainMenu={showMainMenu}
                showMyAccount={showMyAccount}
                showSignIn={showSignIn}
                view={view}
            />
        </Suspense>
    ) : null;

    return (
        <Portal>
            {/* eslint-disable-next-line jsx-a11y/no-autofocus */}
            <FocusScope contain={isOpen} restoreFocus autoFocus>
                {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
                <aside className={rootClassName}>
                    <header className={classes.header}>
                        <NavHeader
                            isTopLevel={isTopLevel}
                            onBack={handleBack}
                            view={view}
                        />
                    </header>
                    <div className={bodyClassName}>{contents}</div>
                    <div className={classes.stockStatusMessageContainer}>
                        <StockStatusMessage cartItems={productList} />
                    </div>
                    <div className={classes.cartTotal}>{cartTotal}</div>
                    <div className={classes.footer}>
                        <Button
                            onClick={() => (
                                handleProceedToCheckout(), handleBack()
                            )}
                            priority="high"
                            className={classes.checkoutButton}
                            disabled={loading || isCartEmpty}
                            data-cy="Minicart-checkoutButton"
                        >
                            <Icon
                                size={16}
                                src={LockIcon}
                                classes={{
                                    icon: classes.checkoutIcon
                                }}
                            />
                            <FormattedMessage
                                id={'navigation.checkoutText'}
                                defaultMessage={'Compelete Checkout'}
                            />
                        </Button>
                        <Link to="/cart" onClick={handleBack}>
                            <span>
                                <FormattedMessage
                                    id={'navigation.cartText'}
                                    defaultMessage={'Go To Cart'}
                                />
                            </span>
                        </Link>
                    </div>
                    <div className={modalClassName}>{authModal}</div>
                </aside>
            </FocusScope>
        </Portal>
    );
};

export default CartNavigation;

CartNavigation.propTypes = {
    classes: shape({
        body: string,
        form_closed: string,
        form_open: string,
        footer: string,
        header: string,
        root: string,
        root_open: string,
        signIn_closed: string,
        signIn_open: string
    })
};
