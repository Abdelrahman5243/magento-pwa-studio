import React, { Children } from 'react';
import {
    arrayOf,
    bool,
    number,
    oneOf,
    shape,
    string,
    object
} from 'prop-types';
import defaultClasses from './slider.module.css';
import shallowMerge from '@croco/v1.0.0/src/peregrine/lib/util/shallowMerge.js';
import { useStyle } from '@magento/venia-ui/lib/classify';
import { useMediaQuery } from '@magento/peregrine/lib/hooks/useMediaQuery';
import { jarallax } from 'jarallax';

import { Swiper, SwiperSlide } from 'swiper/react/swiper-react.js';
import SwiperCore, { Navigation, Autoplay, Pagination } from 'swiper';
import 'swiper/swiper-bundle.css';

SwiperCore.use([Navigation, Autoplay, Pagination]);

const Slider = props => {
    const mergedClasses = shallowMerge(defaultClasses, props.classes || {});
    const classes = useStyle(mergedClasses, props.classes);

    const {
        minHeight,
        autoplay,
        autoplaySpeed,
        infinite = true,
        showArrows = false,
        showDots = false,
        textAlign,
        border,
        borderColor,
        borderWidth,
        borderRadius,
        marginTop,
        marginRight,
        marginBottom,
        marginLeft,
        mediaQueries,
        paddingTop,
        paddingRight,
        paddingBottom,
        paddingLeft,
        cssClasses = [],
        children
    } = props;

    const { styles: mediaQueryStyles } = useMediaQuery({ mediaQueries });

    const dynamicStyles = {
        minHeight,
        textAlign,
        border,
        borderColor,
        borderWidth,
        borderRadius,
        marginTop,
        marginRight,
        marginBottom,
        marginLeft,
        paddingTop,
        paddingRight,
        paddingBottom,
        paddingLeft
    };

    return (
        <div
            aria-live="polite"
            aria-busy="false"
            className={[classes.root, ...cssClasses].join(' ')}
            style={{ ...dynamicStyles, ...mediaQueryStyles }}
        >
            <Swiper
                slidesPerView={1}
                spaceBetween={0}
                navigation={showArrows}
                loop={infinite}
                autoplay={{
                    delay: autoplaySpeed || 3000,
                    disableOnInteraction: false
                }}
                pagination={showDots ? { clickable: true } : false}
            >
                {Children.map(children, (child, index) => (
                    <SwiperSlide key={index}>{child}</SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

Slider.propTypes = {
    classes: shape({
        root: string,
        bannerRoot: string,
        bannerLink: string,
        bannerWrapper: string,
        bannerPosterOverlay: string
    }),
    appearance: oneOf(['default']),
    minHeight: string,
    autoplay: bool,
    autoplaySpeed: number,
    infinite: bool,
    showArrows: bool,
    showDots: bool,
    textAlign: string,
    border: string,
    borderColor: string,
    borderWidth: string,
    borderRadius: string,
    marginTop: string,
    marginRight: string,
    marginBottom: string,
    marginLeft: string,
    mediaQueries: arrayOf(
        shape({
            media: string,
            style: object
        })
    ),
    paddingTop: string,
    paddingRight: string,
    paddingBottom: string,
    paddingLeft: string,
    cssClasses: arrayOf(string)
};

export default Slider;
