#!/bin/sh
export NODE_OPTIONS=--openssl-legacy-provider
rm -rf node_modules/
yarn install
cp @croco/v1.0.0/src/venia-ui/i18n/ar_EG.json node_modules/@magento/venia-ui/i18n/
cp @croco/v1.0.0/src/venia-ui/i18n/en_US.json node_modules/@magento/venia-ui/i18n/
yarn watch
