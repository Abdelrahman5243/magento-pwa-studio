import { gql } from '@apollo/client';

export const ProductDetailsFragment = gql`
    fragment ProductDetailsFragment on ProductInterface {
        __typename
        categories {
            name
            uid
            breadcrumbs {
                category_uid
                __typename
            }
            __typename
        }
        description {
            html
            __typename
        }
        short_description {
            html
            __typename
        }
        id
        uid
        media_gallery_entries {
            uid
            label
            position
            disabled
            file
            __typename
        }
        meta_description
        name
        price {
            regularPrice {
                amount {
                    currency
                    value
                    __typename
                }
                __typename
            }
            __typename
        }
        price_range {
            maximum_price {
                final_price {
                    currency
                    value
                    __typename
                }
                discount {
                    amount_off
                    __typename
                }
                __typename
            }
            __typename
        }
        related_products {
            id
            uid
            name
            sku
            url_key
            small_image {
                url
            }
            price_range {
                maximum_price {
                    final_price {
                        value
                        currency
                    }
                }
            }
        }
        sku
        small_image {
            url
            __typename
        }
        only_x_left_in_stock
        stock_status
        url_key
        ... on ConfigurableProduct {
            configurable_options {
                attribute_code
                attribute_id
                uid
                label
                values {
                    uid
                    default_label
                    label
                    store_label
                    use_default_value
                    value_index
                    swatch_data {
                        value
                        ... on ImageSwatchData {
                            thumbnail
                            __typename
                        }
                        value
                        __typename
                    }
                    __typename
                }
                __typename
            }
            variants {
                attributes {
                    code
                    value_index
                    __typename
                }
                product {
                    uid
                    swatch_image
                    media_gallery_entries {
                        uid
                        disabled
                        file
                        label
                        position
                        __typename
                    }
                    sku
                    stock_status
                    price {
                        regularPrice {
                            amount {
                                currency
                                value
                                __typename
                            }
                            __typename
                        }
                        __typename
                    }
                    price_range {
                        maximum_price {
                            final_price {
                                currency
                                value
                                __typename
                            }
                            discount {
                                amount_off
                                __typename
                            }
                            __typename
                        }
                        __typename
                    }
                    __typename
                }
                __typename
            }
            __typename
        }
    }
`;
