import React from 'react';
import { FormattedMessage } from 'react-intl';
import { func, shape, string } from 'prop-types';
import { Link } from 'react-router-dom';
import { useStyle } from '@magento/venia-ui/lib/classify';
import defaultClasses from './errorView.module.css';
import errorImage from './404Img.svg';

const ErrorView = props => {
    const classes = useStyle(defaultClasses, props.classes);

    const {
        message = (
            <FormattedMessage
                id={'errorView.message'}
                defaultMessage={"You lost your way !"}
            />
        ),
        buttonPrompt = (
            <FormattedMessage
                id={'errorView.goHome'}
                defaultMessage={"Take me home"}
            />
        ),
    } = props;

    return (
        <>
            <div className={classes.root} data-cy="ErrorView-root">
                <img src={errorImage} alt="Background" className={classes.fullWidthImage} />
                <div className={classes.content}>
                    <p className={classes.header} aria-label="Error Header">
                        <span>404</span>
                    </p>
                    <p className={classes.message} data-cy="ErrorView-message">
                        {message}
                    </p>
                    <div className={classes.actionsContainer}>
                        <Link className={classes.goHomeButton} aria-label="Go back to the homepage" to="/">
                            {buttonPrompt}
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
};

ErrorView.propTypes = {
    header: string,
    message: string,
    buttonPrompt: string,
    onClick: func,
    classes: shape({
        root: string,
        content: string,
        errorCode: string,
        header: string,
        message: string,
        actionsContainer: string
    })
};

export default ErrorView;
