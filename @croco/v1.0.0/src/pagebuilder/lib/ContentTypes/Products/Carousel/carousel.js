import React from 'react';
import GalleryItem from '@magento/venia-ui/lib/components/Gallery/item';
import { useCarousel } from './useCarousel';
import { Swiper, SwiperSlide } from 'swiper/react/swiper-react.js';
import SwiperCore, { Navigation, Autoplay, Pagination } from 'swiper';
import 'swiper/swiper-bundle.css';

const Carousel = props => {
    const { settings, items } = props;

    const { storeConfig } = useCarousel();

    const galleryItems = items.map((item, index) => (
        <GalleryItem key={index} item={item} storeConfig={storeConfig} />
    ));

    return (
        <Swiper
            spaceBetween={0}
            navigation={true}
            loop={true}
            pagination={false}
            breakpoints={{
                320: {
                    slidesPerView: 1
                },
                640: {
                    slidesPerView: 2
                },
                768: {
                    slidesPerView: 2
                },
                1024: {
                    slidesPerView: 4
                }
            }}
        >
            {galleryItems.map((child, index) => (
                <SwiperSlide key={index}>{child}</SwiperSlide>
            ))}
        </Swiper>
    );
};

export default Carousel;
