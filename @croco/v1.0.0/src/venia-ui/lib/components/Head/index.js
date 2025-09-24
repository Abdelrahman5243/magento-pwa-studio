import React, { useMemo } from 'react';
import { useQuery, gql } from '@apollo/client';
export { default as HeadProvider } from './headProvider';
import { Helmet } from 'react-helmet-async';
Helmet.defaultProps.defer = false;

export const Link = props => {
    const { children, ...tagProps } = props;
    return (
        <Helmet>
            <link {...tagProps}>{children}</link>
        </Helmet>
    );
};

export const Meta = props => {
    const { children, ...tagProps } = props;
    return (
        <Helmet>
            <meta {...tagProps}>{children}</meta>
        </Helmet>
    );
};

export const Style = props => {
    const { children, ...tagProps } = props;
    return (
        <Helmet>
            <style {...tagProps}>{children}</style>
        </Helmet>
    );
};

export const Title = props => {
    const { children, ...tagProps } = props;
    return (
        <Helmet>
            <title {...tagProps}>{children}</title>
        </Helmet>
    );
};

const STORE_NAME_QUERY = gql`
    query getStoreName {
        # eslint-disable-next-line @graphql-eslint/require-id-when-available
        storeConfig {
            store_code
            store_name
        }
    }
`;

export const StoreTitle = props => {
    const { children, ...tagProps } = props;

    const { data: storeNameData } = useQuery(STORE_NAME_QUERY);

    const storeName = useMemo(() => {
        return storeNameData
            ? storeNameData.storeConfig.store_name
            : STORE_NAME;
    }, [storeNameData]);

    // lang & dir logic
    const isArabicStore = storeNameData?.storeConfig?.store_code === 'arabic';
    const lang = isArabicStore ? 'ar-EG' : 'en-US';
    const dir = isArabicStore ? 'rtl' : 'ltr';

    let titleText;
    if (children) {
        titleText = `${children} - ${storeName}`;
    } else {
        titleText = storeName;
    }

    return (
        <Helmet>
            <html lang={lang} dir={dir} />
            <title {...tagProps}>{titleText}</title>
        </Helmet>
    );
};
