import React, { Suspense } from 'react';
import { Route, Switch, useLocation } from 'react-router-dom';

import { useScrollTopOnChange } from '@magento/peregrine/lib/hooks/useScrollTopOnChange';
import { fullPageLoadingIndicator } from '../LoadingIndicator';
import HomePage from '../HomePage';
import MagentoRoute from '../MagentoRoute';
import CartPage from '../CartPage/cartPage';
import CreateAccountPage from '../CreateAccountPage/createAccountPage';
import SignInPage from '../SignInPage/signInPage';
import WishlistPage from '../WishlistPage/wishlistPage';
import SearchPage from '../SearchPage/searchPage';
import CheckoutPage from '../CheckoutPage/checkoutPage';
import OrderHistoryPage from '../OrderHistoryPage/orderHistoryPage';
import ForgotPasswordPage from '../ForgotPasswordPage/forgotPasswordPage';

const Routes = () => {
    const { pathname } = useLocation();
    useScrollTopOnChange(pathname);

    return (
        <Suspense fallback={fullPageLoadingIndicator}>
            <Switch>
                {/* <Route exact path="/cart">
                    <CartPage />
                </Route>
                <Route exact path="/create-account">
                    <CreateAccountPage />
                </Route>
                <Route exact path="/sign-in">
                    <SignInPage />
                </Route>
                <Route exact path="/wishlist">
                    <WishlistPage />
                </Route>
                <Route exact path="/search.html">
                    <SearchPage />
                </Route>
                <Route exact path="/checkout">
                    <CheckoutPage />
                </Route>
                <Route exact path="/order-history">
                    <OrderHistoryPage />
                </Route>
                <Route exact path="/forgot-password">
                    <ForgotPasswordPage />
                </Route>
                 */}
                {/*
                 * Client-side routes are injected by BabelRouteInjectionPlugin here.
                 * Venia's are defined in packages/venia-ui/lib/targets/venia-ui-intercept.js
                 */}
                <Route>
                    <MagentoRoute />
                    {/*
                     * The Route below is purposefully nested with the MagentoRoute above.
                     * MagentoRoute renders the CMS page, and HomePage adds a stylesheet.
                     * HomePage would be obsolete if the CMS could deliver a stylesheet.
                     */}
                    <Route exact path="/">
                        <HomePage />
                    </Route>
                </Route>
            </Switch>
        </Suspense>
    );
};

export default Routes;
const availableRoutes = [];
export { availableRoutes };
