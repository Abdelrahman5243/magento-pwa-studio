// relatedProducts.gql.js
import { gql } from '@apollo/client';

export const GET_RELATED_PRODUCTS = gql`
  query GetProductWithRelated($sku: String!) {
    products(filter: { sku: { eq: $sku } }) {
      items {
        uid
        id
        name
        sku
        url_key
        small_image {
          url
        }
        price_range {
          minimum_price {
            regular_price {
              value
              currency
            }
          }
        }
        related_products {
          uid
          id
          name
          sku
          url_key
          small_image {
            url
          }
          price_range {
            minimum_price {
              regular_price {
                value
                currency
              }
            }
          }
        }
        upsell_products {
          uid
          id
          name
          sku
          url_key
        }
        crosssell_products {
          uid
          id
          name
          sku
          url_key
        }
      }
    }
  }
`;
