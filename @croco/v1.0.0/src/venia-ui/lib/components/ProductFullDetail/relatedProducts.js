import React from 'react';

import GalleryItem from '@croco/v1.0.0/src/venia-ui/lib/components/Gallery/item.js';
import Carousel from '@croco/v1.0.0/src/pagebuilder/lib/ContentTypes/Products/Carousel/carousel.js';

import defaultClasses from './relatedProducts.module.css';
import { useStyle } from '../../classify';

const RelatedProducts = ({ products }) => {
    const classes = useStyle(defaultClasses);

    if (!products || products.length === 0) {
        return null;
    }

    return (
        <section className={classes.root}>
            <h2 className={classes.title}>Related Products</h2>
            <Carousel
                items={products.map(product => {
                    return (
                        <GalleryItem
                            key={product.uid || product.id}
                            item={product}
                            classes={{ root: classes.card }}
                        />
                    );
                })}
                itemsPerPage={4}
                autoplay={false}
                loop={true}
            />
        </section>
    );
};

export default RelatedProducts;
