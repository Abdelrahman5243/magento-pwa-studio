import React from 'react';
import { shape, string } from 'prop-types';
import { useLocation } from 'react-router-dom';

import { useStyle } from '../../classify';
import defaultClasses from './footer.module.css';
import CmsBlockGroup from '@magento/venia-ui/lib/components/CmsBlock';
import { FormattedMessage, useIntl } from 'react-intl';
import Newsletter from '../Newsletter/newsletter';
import { useWindowSize } from '@magento/peregrine';

const Footer = props => {
    const { pathname } = useLocation();
    const { innerWidth } = useWindowSize();
    const { isArabicStore } = props;
    const classes = useStyle(defaultClasses, props.classes);
    const { formatMessage } = useIntl();
    const isDesktop = innerWidth > 992;

    const isCategoriesPage = !isDesktop && pathname === '/categories';

    const EmailPlaceholder = formatMessage({
        id: 'footer.EmailPlaceholder',
        defaultMessage: 'Email'
    });
    return (
        <footer
            data-cy="Footer-root"
            className={`${classes.root} ${
                isCategoriesPage ? classes.categoriesPage : ''
            }`}
        >
            <section className={classes.emailFooter}>
                <div className={classes.newsletterContent}>
                    <div htmlFor="email" className={classes.newsletterLabel}>
                        <FormattedMessage
                            id={'footer.newsletterLabel'}
                            defaultMessage={
                                'Subscribe to our newsletter to get all the offers'
                            }
                        />
                    </div>

                    <div className={classes.newsletterInput}>
                        <Newsletter />
                    </div>
                    <div />
                </div>
            </section>
            {isArabicStore && <CmsBlockGroup identifiers="footer-pwa" />}
            {!isArabicStore && <CmsBlockGroup identifiers="footer-pwa" />}
        </footer>
    );
};

export default Footer;

Footer.propTypes = {
    classes: shape({
        root: string
    })
};
