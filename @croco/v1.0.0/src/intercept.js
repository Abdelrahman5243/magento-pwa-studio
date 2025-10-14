/**
 * Custom intercept file for the extension
 * By default you can only use target of @magento/pwa-buildpack.
 *
 * If do want extend @magento/peregrine or @magento/venia-ui
 * you should add them to peerDependencies to your package.json
 *
 * If you want to add overwrites for @magento/venia-ui components you can use
 * moduleOverrideWebpackPlugin and componentOverrideMapping
 */
const { exact } = require('prop-types');
const componentOverrideMapping = require('./componentOverrideMapping.js');
const moduleOverrideWebpackPlugin = require('./moduleOverrideWebpackPlugin.js');
module.exports = targets => {
    targets.of('@magento/pwa-buildpack').specialFeatures.tap(flags => {
        /**
         *  Wee need to activated esModules and cssModules to allow build pack to load our extension
         * {@link https://magento.github.io/pwa-studio/pwa-buildpack/reference/configure-webpack/#special-flags}.
         */
        flags[targets.name] = { esModules: true, cssModules: true };
    });

    targets.of('@magento/venia-ui').routes.tap(routesArray => {
        // routesArray.push({
        //     name: 'comparison list',
        //     pattern: '/comparison-list',
        //     path:
        //         '@alsannat/v14.3.1/src/venia-ui/lib/components/ComparisonListPage',
        // exact: true,
        // authed: true,
        // redirectTo: '/'
        // });

        routesArray.push({
            name: 'cart',
            pattern: '/cart',
            path:
                '@croco/v1.0.0/src/venia-ui/lib/components/CartPage/cartPage.js',
        exact: true,
        authed: true,
        redirectTo: '/'
        });



        return routesArray;
    });

    targets.of('@magento/pwa-buildpack').webpackCompiler.tap(compiler => {
        new moduleOverrideWebpackPlugin(componentOverrideMapping).apply(
            compiler
        );
    });
};
