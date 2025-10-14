import React, { useMemo } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import { Heart } from 'react-feather';
import { gql } from '@apollo/client';
import { Link } from 'react-router-dom';
import { useProduct } from '@magento/peregrine/lib/talons/CartPage/ProductListing/useProduct';
import resourceUrl from '@magento/peregrine/lib/util/makeUrl';
import Price from '@magento/venia-ui/lib/components/Price';

import { useStyle } from '../../../classify';
import Icon from '../../Icon';
import Image from '../../Image';
import ProductOptions from '../../LegacyMiniCart/productOptions';
import Section from '../../LegacyMiniCart/section';
import AddToListButton from '../../Wishlist/AddToListButton';
import Quantity from './quantity';
import { AvailableShippingMethodsCartFragment } from '@magento/peregrine/lib/talons/CartPage/PriceAdjustments/ShippingMethods/shippingMethodsFragments.gql.js';

import defaultClasses from './product.module.css';

// Note: Avoid schema-specific fragments (gift cards/options) to prevent errors on backends
// that do not support them. Use a minimal cart fragment for cache updates instead.

const IMAGE_SIZE = 100;

const HeartIcon = <Icon size={16} src={Heart} />;

const Product = props => {
    const { item } = props;

    const { formatMessage } = useIntl();
    const talonProps = useProduct({
        operations: {
            removeItemMutation: REMOVE_ITEM_MUTATION,
            updateItemQuantityMutation: UPDATE_QUANTITY_MUTATION
        },
        ...props
    });

    const {
        addToWishlistProps,
        errorMessage,
        handleEditItem,
        handleRemoveFromCart,
        handleUpdateItemQuantity,
        isEditable,
        product,
        isProductUpdating
    } = talonProps;

    const {
        currency,
        image,
        name,
        options,
        quantity,
        stockStatus,
        unitPrice,
        urlKey,
        urlSuffix
    } = product;

    const classes = useStyle(defaultClasses, props.classes);

    const itemClassName = isProductUpdating
        ? classes.item_disabled
        : classes.item;

    const editItemSection = isEditable ? (
        <Section
            text={formatMessage({
                id: 'product.editItem',
                defaultMessage: 'Edit item'
            })}
            data-cy="Product-Section-editItem"
            onClick={handleEditItem}
            icon="Edit2"
            classes={{
                text: classes.sectionText
            }}
        />
    ) : null;

    const itemLink = useMemo(
        () => resourceUrl(`/${urlKey}${urlSuffix || ''}`),
        [urlKey, urlSuffix]
    );

    const stockStatusMessage =
        stockStatus === 'OUT_OF_STOCK'
            ? formatMessage({
                  id: 'product.outOfStock',
                  defaultMessage: 'Out-of-stock'
              })
            : '';

    return (
        <li className={classes.root} data-cy="Product-root">
            <span className={classes.errorText}>{errorMessage}</span>
            <div className={itemClassName}>
                <Link
                    to={itemLink}
                    className={classes.imageContainer}
                    data-cy="Product-imageContainer"
                >
                    <Image
                        alt={name}
                        classes={{
                            root: classes.imageRoot,
                            image: classes.image
                        }}
                        width={IMAGE_SIZE}
                        resource={image}
                        data-cy="Product-image"
                    />
                </Link>
                <div className={classes.details}>
                    <div className="flex justify-between">
                        <div className={classes.name} data-cy="Product-name">
                            <Link to={itemLink}>{name}</Link>
                        </div>
                        <span className={classes.price} data-cy="Product-price">
                            <Price currencyCode={currency} value={unitPrice} />
                            <FormattedMessage
                                id={'product.price'}
                                defaultMessage={' ea.'}
                            />
                        </span>
                    </div>
                    <ProductOptions
                        options={options}
                        classes={{
                            options: classes.options,
                            optionLabel: classes.optionLabel
                        }}
                    />
                    <span className={classes.stockStatusMessage}>
                        {stockStatusMessage}
                    </span>
                    <div className="flex justify-between">
                        <div className="flex gap-4 items-center">
                            <Section
                                text={formatMessage({
                                    id: 'product.removeFromCart',
                                    defaultMessage: 'Remove from cart'
                                })}
                                data-cy="Product-Section-removeFromCart"
                                onClick={handleRemoveFromCart}
                                icon="Trash"
                                classes={{
                                    text: classes.sectionText
                                }}
                            />
                            <AddToListButton
                                {...addToWishlistProps}
                                classes={{
                                    root: classes.addToListButton,
                                    root_selected:
                                        classes.addToListButton_selected
                                }}
                                icon={HeartIcon}
                            />
                        </div>

                        <div className={classes.quantity}>
                            <Quantity
                                itemId={item.id}
                                initialValue={quantity}
                                onChange={handleUpdateItemQuantity}
                            />
                        </div>
                    </div>
                </div>
                {/* <Kebab
                    classes={{
                        root: classes.kebab
                    }}
                    disabled={true}
                >
                    {editItemSection}
                    <Section
                        text={formatMessage({
                            id: 'product.removeFromCart',
                            defaultMessage: 'Remove from cart'
                        })}
                        data-cy="Product-Section-removeFromCart"
                        onClick={handleRemoveFromCart}
                        icon="Trash"
                        classes={{
                            text: classes.sectionText
                        }}
                    />
                    <li>
                        <AddToListButton
                            {...addToWishlistProps}
                            classes={{
                                root: classes.addToListButton,
                                root_selected: classes.addToListButton_selected
                            }}
                            icon={HeartIcon}
                        />
                    </li>
                </Kebab> */}
            </div>
        </li>
    );
};

export default Product;

// Minimal fragment to keep Apollo cache in sync without relying on backend-specific fields
// export const REMOVE_ITEM_MUTATION = gql`
//     mutation removeItem($cartId: String!, $itemId: ID!) {
//         removeItemFromCart(
//             input: { cart_id: $cartId, cart_item_uid: $itemId }
//         ) {
//             cart {
//                 id
//                 total_quantity
//                 items {
//                     uid
//                     quantity
//                     prices {
//                         price {
//                             currency
//                             value
//                         }
//                         row_total {
//                             value
//                         }
//                         total_item_discount {
//                             value
//                         }
//                     }
//                 }
//                 prices {
//                     grand_total {
//                         currency
//                         value
//                     }
//                     subtotal_excluding_tax {
//                         currency
//                         value
//                     }
//                     subtotal_including_tax {
//                         currency
//                         value
//                     }
//                 }
//             }
//         }
//     }
// `;

// export const UPDATE_QUANTITY_MUTATION = gql`
//     mutation updateItemQuantity(
//         $cartId: String!
//         $itemId: ID!
//         $quantity: Float!
//     ) {
//         updateCartItems(
//             input: {
//                 cart_id: $cartId
//                 cart_items: [{ cart_item_uid: $itemId, quantity: $quantity }]
//             }
//         ) {
//             cart {
//                 id
//                 total_quantity
//                 items {
//                     uid
//                     quantity
//                     prices {
//                         price {
//                             currency
//                             value
//                         }
//                         row_total {
//                             value
//                         }
//                         total_item_discount {
//                             value
//                         }
//                     }
//                 }
//                 prices {
//                     grand_total {
//                         currency
//                         value
//                     }
//                     subtotal_excluding_tax {
//                         currency
//                         value
//                     }
//                     subtotal_including_tax {
//                         currency
//                         value
//                     }
//                 }
//             }
//         }
//     }
// `;

export const REMOVE_ITEM_MUTATION = gql`
    mutation removeItem($cartId: String!, $itemId: ID!) {
        removeItemFromCart(
            input: { cart_id: $cartId, cart_item_uid: $itemId }
        ) {
            cart {
                id
                total_quantity
                items {
                    uid
                    product {
                        uid
                        name
                        sku
                        small_image {
                            url
                        }
                        url_key
                    }
                    quantity
                    prices {
                        price {
                            value
                            currency
                        }
                        total_item_discount {
                            value
                        }
                    }
                    ... on ConfigurableCartItem {
                        configurable_options {
                            option_label
                            value_label
                            configurable_product_option_value_uid
                        }
                    }
                }
                prices {
                    grand_total {
                        value
                        currency
                    }
                    subtotal_excluding_tax {
                        value
                        currency
                    }
                    discounts {
                        # أضف هذا لتتبع الخصومات
                        amount {
                            value
                            currency
                        }
                        label
                    }
                }
                applied_coupons {
                    # أضف هذا لتتبع الكوبونات المطبقة
                    code
                }
                ...AvailableShippingMethodsCartFragment
            }
        }
    }
    ${AvailableShippingMethodsCartFragment}
`;

export const UPDATE_QUANTITY_MUTATION = gql`
    mutation updateItemQuantity(
        $cartId: String!
        $itemId: ID!
        $quantity: Float!
    ) {
        updateCartItems(
            input: {
                cart_id: $cartId
                cart_items: [{ cart_item_uid: $itemId, quantity: $quantity }]
            }
        ) {
            cart {
                id
                total_quantity
                items {
                    uid
                    product {
                        uid
                        name
                        sku
                        small_image {
                            url
                        }
                        url_key
                    }
                    quantity
                    prices {
                        price {
                            value
                            currency
                        }
                        total_item_discount {
                            value
                        }
                    }
                    ... on ConfigurableCartItem {
                        configurable_options {
                            option_label
                            value_label
                            configurable_product_option_value_uid
                        }
                    }
                }
                prices {
                    grand_total {
                        value
                        currency
                    }
                    subtotal_excluding_tax {
                        value
                        currency
                    }
                    discounts {
                        # أضف هذا لتتبع الخصومات
                        amount {
                            value
                            currency
                        }
                        label
                    }
                }
                applied_coupons {
                    # أضف هذا لتتبع الكوبونات المطبقة
                    code
                }
                ...AvailableShippingMethodsCartFragment
            }
        }
    }
    ${AvailableShippingMethodsCartFragment}
`;
