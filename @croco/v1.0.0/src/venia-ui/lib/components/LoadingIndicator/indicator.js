import React from 'react';

import defaultClasses from './indicator.module.css';
import { useStyle } from '../../classify';
import { Loader as LoaderIcon } from 'react-feather';
import Icon from '../Icon';
import loading from './gif.gif';
const LoadingIndicator = props => {
    const classes = useStyle(defaultClasses, props.classes);
    const className = props.global ? classes.global : classes.root;

    return (
        <div className={className}>
            <img src={loading} alt="Loading..." width={80} height={80} />
        </div>
    );
};

export default LoadingIndicator;