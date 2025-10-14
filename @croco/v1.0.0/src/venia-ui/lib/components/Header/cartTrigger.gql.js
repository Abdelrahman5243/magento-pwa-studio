import { gql } from '@apollo/client';

import { CartTriggerFragment } from '@croco/v1.0.0/src/peregrine/lib/talons/Header/cartTriggerFragments.gql.js';

export const GET_ITEM_COUNT_QUERY = gql`
    query getItemCount($cartId: String!) {
        cart(cart_id: $cartId) {
            id
            ...CartTriggerFragment
        }
    }
    ${CartTriggerFragment}
`;
