import { gql } from '@apollo/client';

export const GET_PRODUCT_REVIEWS = gql`
    query GetProductReviews($sku: String!) {
        products(filter: { sku: { eq: $sku } }) {
            items {
                uid
                sku
                reviews {
                    items {
                        nickname
                        summary
                        text
                        created_at
                        average_rating
                    }
                }
            }
        }
    }
`;
