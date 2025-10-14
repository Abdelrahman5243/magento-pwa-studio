import React, { useMemo, Fragment, Suspense } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import { arrayOf, bool, number, shape, string } from 'prop-types';
import { Form } from 'informed';
import { Info } from 'react-feather';

import Price from '@magento/venia-ui/lib/components/Price';
import { useProductFullDetail } from '@magento/peregrine/lib/talons/ProductFullDetail/useProductFullDetail';
import { isProductConfigurable } from '@magento/peregrine/lib/util/isProductConfigurable';

import tabbayIcon from './tabbayIcon.svg';
import tamaraIcon from './tamaraIcon.svg';
import infoIcon from './infoIcon.svg';
import { useStyle } from '../../classify';
import Breadcrumbs from '../Breadcrumbs';
import Button from '../Button';
import Carousel from '../ProductImageCarousel';
import FormError from '../FormError';
import QuantityStepper from '../QuantityStepper';
import RichContent from '../RichContent/richContent';
import { ProductOptionsShimmer } from '../ProductOptions';
import CustomAttributes from './CustomAttributes';
import defaultClasses from './productFullDetail.module.css';
import deliveryIcon from './deliveryIcon.svg';
import refundIcon from './refundIcon.svg';
const WishlistButton = React.lazy(() => import('../Wishlist/AddToListButton'));
const Options = React.lazy(() => import('../ProductOptions'));
import AccordionSectionForm from './accordionSectionForm';
import RelatedProducts from './relatedProducts';
import CmsBlockGroup from '@magento/venia-ui/lib/components/CmsBlock';
import Specifications from './Specifications';
import Reviews from './Reviews';

// Correlate a GQL error message to a field. GQL could return a longer error
// string but it may contain contextual info such as product id. We can use
// parts of the string to check for which field to apply the error.
const ERROR_MESSAGE_TO_FIELD_MAPPING = {
    'The requested qty is not available': 'quantity',
    'Product that you are trying to add is not available.': 'quantity',
    "The product that was requested doesn't exist.": 'quantity'
};

// Field level error messages for rendering.
const ERROR_FIELD_TO_MESSAGE_MAPPING = {
    quantity: 'The requested quantity is not available.'
};

const PRODUCT_SLIDER = 'product-page-slider';

const ProductFullDetail = props => {
    const { product } = props;

    const talonProps = useProductFullDetail({ product });

    const {
        breadcrumbCategoryId,
        errorMessage,
        handleAddToCart,
        handleSelectionChange,
        isOutOfStock,
        isEverythingOutOfStock,
        outOfStockVariants,
        isAddToCartDisabled,
        isSupportedProductType,
        mediaGalleryEntries,
        productDetails,
        customAttributes,
        wishlistButtonProps
    } = talonProps;

    const { formatMessage } = useIntl();

    const classes = useStyle(defaultClasses, props.classes);

    const options = isProductConfigurable(product) ? (
        <Suspense fallback={<ProductOptionsShimmer />}>
            <Options
                onSelectionChange={handleSelectionChange}
                options={product.configurable_options}
                isEverythingOutOfStock={isEverythingOutOfStock}
                outOfStockVariants={outOfStockVariants}
            />
        </Suspense>
    ) : null;

    const breadcrumbs = breadcrumbCategoryId ? (
        <Breadcrumbs
            categoryId={breadcrumbCategoryId}
            currentProduct={productDetails.name}
        />
    ) : null;

    // Fill a map with field/section -> error.
    const errors = new Map();
    if (errorMessage) {
        Object.keys(ERROR_MESSAGE_TO_FIELD_MAPPING).forEach(key => {
            if (errorMessage.includes(key)) {
                const target = ERROR_MESSAGE_TO_FIELD_MAPPING[key];
                const message = ERROR_FIELD_TO_MESSAGE_MAPPING[target];
                errors.set(target, message);
            }
        });

        // Handle cases where a user token is invalid or expired. Preferably
        // this would be handled elsewhere with an error code and not a string.
        if (errorMessage.includes('The current user cannot')) {
            errors.set('form', [
                new Error(
                    formatMessage({
                        id: 'productFullDetail.errorToken',
                        defaultMessage:
                            'There was a problem with your cart. Please sign in again and try adding the item once more.'
                    })
                )
            ]);
        }

        // Handle cases where a cart wasn't created properly.
        if (
            errorMessage.includes('Variable "$cartId" got invalid value null')
        ) {
            errors.set('form', [
                new Error(
                    formatMessage({
                        id: 'productFullDetail.errorCart',
                        defaultMessage:
                            'There was a problem with your cart. Please refresh the page and try adding the item once more.'
                    })
                )
            ]);
        }

        //  An unknown error should still present a readable message.
        if (!errors.size) {
            errors.set('form', [
                new Error(
                    formatMessage({
                        id: 'productFullDetail.errorUnknown',
                        defaultMessage:
                            'Could not add item to cart. Please check required options and try again.'
                    })
                )
            ]);
        }
    }

    const customAttributesDetails = useMemo(() => {
        const list = [];
        const pagebuilder = [];
        const skuAttribute = {
            attribute_metadata: {
                uid: 'attribute_sku',
                used_in_components: ['PRODUCT_DETAILS_PAGE'],
                ui_input: {
                    ui_input_type: 'TEXT'
                },
                label: formatMessage({
                    id: 'global.sku',
                    defaultMessage: 'SKU'
                })
            },
            entered_attribute_value: {
                value: productDetails.sku
            }
        };
        if (Array.isArray(customAttributes)) {
            customAttributes.forEach(customAttribute => {
                if (
                    customAttribute.attribute_metadata.ui_input
                        .ui_input_type === 'PAGEBUILDER'
                ) {
                    pagebuilder.push(customAttribute);
                } else {
                    list.push(customAttribute);
                }
            });
        }
        list.unshift(skuAttribute);
        return {
            list: list,
            pagebuilder: pagebuilder
        };
    }, [customAttributes, productDetails.sku, formatMessage]);

    const cartCallToActionText =
        !isEverythingOutOfStock || !isOutOfStock ? (
            <FormattedMessage
                id="productFullDetail.addItemToCart"
                defaultMessage="Add to Cart"
            />
        ) : (
            <FormattedMessage
                id="productFullDetail.itemOutOfStock"
                defaultMessage="Out of Stock"
            />
        );
    // Error message for screen reader
    const cartActionContent = isSupportedProductType ? (
        <Button
            data-cy="ProductFullDetail-addToCartButton"
            disabled={isAddToCartDisabled}
            aria-disabled={isAddToCartDisabled}
            aria-label={
                isEverythingOutOfStock
                    ? formatMessage({
                          id: 'productFullDetail.outOfStockProduct',
                          defaultMessage: 'This item is currently out of stock'
                      })
                    : ''
            }
            priority="high"
            style={{ width: '100%' }}
            type="submit"
        >
            {cartCallToActionText}
        </Button>
    ) : (
        <div className={classes.unavailableContainer}>
            <Info />
            <p>
                <FormattedMessage
                    id={'productFullDetail.unavailableProduct'}
                    defaultMessage={
                        'This product is currently unavailable for purchase.'
                    }
                />
            </p>
        </div>
    );

    const shortDescription = productDetails.shortDescription ? (
        <RichContent html={productDetails.shortDescription.html} />
    ) : null;

    const pageBuilderAttributes = customAttributesDetails.pagebuilder.length ? (
        <section className={classes.detailsPageBuilder}>
            <CustomAttributes
                classes={{ list: classes.detailsPageBuilderList }}
                customAttributes={customAttributesDetails.pagebuilder}
                showLabels={false}
            />
        </section>
    ) : null;

    return (
        <Fragment>
            {breadcrumbs}
            <Form
                className={classes.root}
                data-cy="ProductFullDetail-root"
                onSubmit={handleAddToCart}
            >
                <section className={classes.imageCarousel}>
                    <Suspense fallback={null}>
                        <div className={classes.wishlistInCarousel}>
                            <WishlistButton {...wishlistButtonProps} iconOnly="true" />
                        </div>
                    </Suspense>
                    <Carousel images={mediaGalleryEntries} />
                </section>
                <div className="w-full">
                    <section className={classes.title}>
                        <h1
                            aria-live="polite"
                            className={classes.productName}
                            data-cy="ProductFullDetail-productName"
                        >
                            {productDetails.name}
                        </h1>
                    </section>
                    {/* <section className={classes.productDescription}>{shortDescription}</section> */}
                    <section className={classes.productPrice}>
                        <Price
                            currencyCode={productDetails.price.currency}
                            value={productDetails.price.value}
                        />
                    </section>
                    <ul className={classes.paymentMethods}>
                        <li>
                            <p>
                                <FormattedMessage
                                    id={'payment.tabbay'}
                                    defaultMessage={
                                        'Pay in 4 interest-free installments of {productPrice} SAR.'
                                    }
                                    values={{
                                        productPrice: (
                                            productDetails.price.value / 4
                                        ).toFixed(2)
                                    }}
                                />
                            </p>
                            <div>
                                <span>
                                    <img src={tabbayIcon} alt="tabbay" />
                                </span>
                                <span>
                                    <img src={infoIcon} alt="info" />
                                </span>
                            </div>
                        </li>
                        <li>
                            <p>
                                <FormattedMessage
                                    id={'payment.tamara'}
                                    defaultMessage={
                                        'Pay in 4 interest-free installments of {productPrice} SAR.'
                                    }
                                    values={{
                                        productPrice: (
                                            productDetails.price.value / 4
                                        ).toFixed(2)
                                    }}
                                />
                            </p>
                            <div>
                                <span>
                                    <img src={tamaraIcon} alt="tamara" />
                                </span>
                                <span>
                                    <img src={infoIcon} alt="info" />
                                </span>
                            </div>
                        </li>
                    </ul>

                    <FormError
                        classes={{
                            root: classes.formErrors
                        }}
                        errors={errors.get('form') || []}
                    />
                    <section className={classes.options}>{options}</section>
                    <div className={`flex gap-4 ${classes.section}`}>
                        <section className={classes.quantity}>
                            <QuantityStepper
                                classes={{ root: classes.quantityRoot }}
                                min={1}
                                message={errors.get('quantity')}
                            />
                        </section>
                        <section className={classes.actions}>
                            {cartActionContent}
                        </section>
                    </div>

                    <section className={classes.shippingInfo}>
                        <div>
                            <span>
                                <img src={deliveryIcon} alt="delivery-icon" />
                            </span>
                            <span>
                                <FormattedMessage
                                    id={'deliveryService'}
                                    defaultMessage={
                                        'Delivery service within 4-7 working days'
                                    }
                                />
                            </span>
                        </div>
                        <div>
                            <span>
                                <img src={refundIcon} alt="refund-icon" />
                            </span>
                            <span>
                                <FormattedMessage
                                    id={'returnService'}
                                    defaultMessage={
                                        'Easy returns within 14 days'
                                    }
                                />
                            </span>
                        </div>
                    </section>
                </div>

                {pageBuilderAttributes}
            </Form>

            <AccordionSectionForm>
                <AccordionSectionForm.Section title="About the product">
                    {productDetails?.shortDescription?.html ? (
                        <div
                            dangerouslySetInnerHTML={{
                                __html: productDetails.shortDescription.html
                            }}
                        />
                    ) : (
                        <p>No description available.</p>
                    )}
                </AccordionSectionForm.Section>

                <AccordionSectionForm.Section title="Specifications">
                    <Specifications
                        sku={product?.sku}
                        color={
                            product?.configurable_options?.[0]?.values
                                ?.map(val => val?.label)
                                ?.join(', ') || 'N/A'
                        }
                        size={
                            product?.configurable_options?.[1]?.values
                                ?.map(val => val?.label)
                                ?.join(', ') || 'N/A'
                        }
                    />
                </AccordionSectionForm.Section>

                <AccordionSectionForm.Section title="Warranty">
                    <p>2 Years Warranty</p>
                </AccordionSectionForm.Section>
            </AccordionSectionForm>

            <CmsBlockGroup identifiers={PRODUCT_SLIDER} />

            <Reviews sku={product.sku} />

            {/* <RelatedProducts products={product.related_products} /> */}
        </Fragment>
    );
};

// ProductFullDetail.propTypes = {
//     classes: shape({
//         cartActions: string,
//         description: string,
//         descriptionTitle: string,
//         details: string,
//         detailsPageBuilder: string,
//         detailsPageBuilderList: string,
//         detailsTitle: string,
//         imageCarousel: string,
//         options: string,
//         productName: string,
//         productPrice: string,
//         quantity: string,
//         quantityTitle: string,
//         quantityRoot: string,
//         root: string,
//         title: string,
//         unavailableContainer: string
//     }),
//     product: shape({
//         __typename: string,
//         id: number,
//         stock_status: string,
//         sku: string.isRequired,
//         price: shape({
//             regularPrice: shape({
//                 amount: shape({
//                     currency: string.isRequired,
//                     value: number.isRequired
//                 })
//             }).isRequired
//         }).isRequired,
//         media_gallery_entries: arrayOf(
//             shape({
//                 uid: string,
//                 label: string,
//                 position: number,
//                 disabled: bool,
//                 file: string.isRequired
//             })
//         ),
//         description: string,
//         short_description: shape({
//             html: string,
//             __typename: string
//         })
//     }).isRequired
// };

export default ProductFullDetail;
