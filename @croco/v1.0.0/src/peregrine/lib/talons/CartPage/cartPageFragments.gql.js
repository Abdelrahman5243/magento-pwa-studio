import { gql } from '@apollo/client';

import { ProductListingFragment } from '@croco/v1.0.0/src/peregrine/lib/talons/CartPage/ProductListing/productListingFragments.gql';
import { PriceSummaryFragment } from '@croco/v1.0.0/src/peregrine/lib/talons/CartPage/PriceSummary/priceSummaryFragments.gql.js';
import { AppliedCouponsFragment } from '@croco/v1.0.0/src/peregrine/lib/talons/CartPage/PriceAdjustments/CouponCode/couponCodeFragments.gql';

export const CartPageFragment = gql`
    fragment CartPageFragment on Cart {
        id
        total_quantity
        ...AppliedCouponsFragment
        ...ProductListingFragment
        ...PriceSummaryFragment
    }
    ${AppliedCouponsFragment}
    ${ProductListingFragment}
    ${PriceSummaryFragment}
`;
