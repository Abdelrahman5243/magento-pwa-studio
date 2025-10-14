import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLazyQuery } from '@apollo/client';
import { useCartContext } from '@magento/peregrine/lib/context/cart';
import mergeOperations from '@magento/peregrine/lib/util/shallowMerge';
import DEFAULT_OPERATIONS from './cartPage.gql';
import { useEventingContext } from '../../context/eventing';

export const useCartPage = (props = {}) => {
    const operations = mergeOperations(DEFAULT_OPERATIONS, props.operations);
    const { getCartDetailsQuery } = operations;

    const [{ cartId } = {}] = useCartContext(); // Already safe with fallback
    const [isCartUpdating, setIsCartUpdating] = useState(false);
    const [wishlistSuccessProps, setWishlistSuccessProps] = useState(null);

    const [fetchCartDetails, { called, data, loading }] = useLazyQuery(
        getCartDetailsQuery,
        {
            fetchPolicy: 'cache-and-network',
            nextFetchPolicy: 'cache-first',
            errorPolicy: 'all'
        }
    );

    const hasItems = data?.cart?.total_quantity;
    const shouldShowLoadingIndicator = called && loading && !hasItems;

    const cartItems = useMemo(() => {
        return data?.cart?.items || [];
    }, [data]);

    const onAddToWishlistSuccess = useCallback(successToastProps => {
        setWishlistSuccessProps(successToastProps);
    }, []);

    const eventingContext = useEventingContext();
    const [, { dispatch } = {}] = Array.isArray(eventingContext)
        ? eventingContext
        : [null, {}];

    useEffect(() => {
        if (!called && cartId && typeof cartId === 'string') {
            fetchCartDetails({ variables: { cartId } });
        }
        setIsCartUpdating(loading);
    }, [fetchCartDetails, called, cartId, loading]);

    useEffect(() => {
        if (called && cartId && !loading && dispatch) {
            dispatch({
                type: 'CART_PAGE_VIEW',
                payload: {
                    cart_id: cartId,
                    products: cartItems
                }
            });
        }
    }, [called, cartItems, cartId, loading, dispatch, hasItems]);

    return {
        cartItems,
        hasItems,
        isCartUpdating,
        fetchCartDetails,
        onAddToWishlistSuccess,
        setIsCartUpdating,
        shouldShowLoadingIndicator,
        wishlistSuccessProps
    };
};
