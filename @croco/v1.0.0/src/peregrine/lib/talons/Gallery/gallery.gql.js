/**
 * Acts as a bridge to the correct GraphQL file (CE/EE).
 * You can manually select which one to use.
 */

// لو انت شغال على النسخة Community Edition
export { default } from './gallery.gql.ce';

// ولو بتستخدم Enterprise Edition، بدل السطر فوق بـ:
// export { default } from './gallery.gql.ee';
