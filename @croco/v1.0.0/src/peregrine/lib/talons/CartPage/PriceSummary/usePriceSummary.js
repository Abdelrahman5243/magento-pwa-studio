import { useCallback } from 'react';
import { useHistory, useRouteMatch } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { useCartContext } from '@magento/peregrine/lib/context/cart';
import mergeOperations from '@magento/peregrine/lib/util/shallowMerge';
import DEFAULT_OPERATIONS from './priceSummary.gql';

const flattenData = data => {
    if (!data) return {};
    return {
        subtotal: data.cart.prices.subtotal_excluding_tax,
        total: data.cart.prices.grand_total,
        discounts: data.cart.prices.discounts,
        taxes: data.cart.prices.applied_taxes,
        shipping: data.cart.shipping_addresses
    };
};

export const usePriceSummary = (props = {}) => {
    const operations = mergeOperations(DEFAULT_OPERATIONS, props.operations);
    const { getPriceSummaryQuery } = operations;

    const [{ cartId }] = useCartContext();
    const history = useHistory();
    const match = useRouteMatch('/checkout');
    const isCheckout = !!match;

    const { error, loading, data } = useQuery(getPriceSummaryQuery, {
        fetchPolicy: 'cache-and-network',
        nextFetchPolicy: 'cache-first',
        skip: !cartId,
        variables: {
            cartId
        }
    });

    if (error) {
        console.error('PriceSummary Query Error:', error.message, error); // Log error details
    }

    const handleProceedToCheckout = useCallback(() => {
        history.push('/checkout');
    }, [history]);

    const handleEnterKeyPress = useCallback(() => {
        return event => {
            if (event.key === 'Enter') {
                handleProceedToCheckout();
            }
        };
    }, [handleProceedToCheckout]);

    return {
        handleProceedToCheckout,
        handleEnterKeyPress,
        hasError: !!error,
        hasItems: data && data.cart ? !!data.cart.items.length : false,
        isCheckout,
        isLoading: !!loading,
        flatData: flattenData(data)
    };
};
