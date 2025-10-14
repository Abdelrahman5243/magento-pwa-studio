import React, { useMemo } from 'react';
import { transparentPlaceholder } from '@magento/peregrine/lib/util/images';
import { useWindowSize } from '@magento/peregrine';
import { useThumbnail } from '@magento/peregrine/lib/talons/ProductImageCarousel/useThumbnail';

import { useStyle } from '../../classify';
import defaultClasses from './thumbnail.module.css';
import Image from '../Image';

const DEFAULT_THUMBNAIL_HEIGHT = 170;
const DEFAULT_THUMBNAIL_WIDTH = 135;

const Thumbnail = props => {
    const classes = useStyle(defaultClasses, props.classes);

    const {
        isActive,
        item: { file, label },
        onClickHandler,
        itemIndex
    } = props;

    const talonProps = useThumbnail({
        onClickHandler,
        itemIndex
    });

    const { handleClick } = talonProps;
    const selectedItem = isActive ? 'Current Image' : 'Next Image';
    const windowSize = useWindowSize();
    const isDesktop = windowSize.innerWidth >= 1024;

    const thumbnailImage = useMemo(() => {
        if (!isDesktop) {
            return null;
        }

        return file ? (
            <Image
                alt={label || ""}
                classes={{ image: classes.image }}
                height={DEFAULT_THUMBNAIL_HEIGHT}
                resource={file}
                width={DEFAULT_THUMBNAIL_WIDTH}
            />
        ) : (
            <Image
                alt={label || ""}
                classes={{ image: classes.image }}
                src={transparentPlaceholder}
            />
        );
    }, [file, isDesktop, label, classes.image]);

    return (
        <button
            type="button"
            className={isActive ? classes.rootSelected : classes.root}
            onClick={handleClick}
            aria-label={selectedItem}
        >
            {thumbnailImage}
        </button>
    );
};

export default Thumbnail;
