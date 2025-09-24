import React from 'react';
import SlickSlider from 'react-slick';
import GalleryItem from '@magento/venia-ui/lib/components/Gallery/item';
import { useCarousel } from './useCarousel';
import { Swiper, SwiperSlide } from 'swiper/react/swiper-react.js';
import SwiperCore, { Navigation, Autoplay, Pagination } from 'swiper';
import 'swiper/swiper-bundle.css';

const Carousel = props => {
    const { settings, items } = props;

    const { storeConfig } = useCarousel();

    const galleryItems = items.map((item, index) => {
        return (
            <GalleryItem key={index} item={item} storeConfig={storeConfig} />
        );
    });

    return <Swiper slidesPerView={4}
        spaceBetween={0}
        navigation={true}
        loop={true}
        pagination={false}>
        {galleryItems.map((child, index) => (
            <SwiperSlide key={index}>{child}</SwiperSlide>
        ))}
    </Swiper>;
};

export default Carousel;
