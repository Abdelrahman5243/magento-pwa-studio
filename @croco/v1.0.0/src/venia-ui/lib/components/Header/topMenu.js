import React from 'react'
import StoreSwitcher from './storeSwitcher';
import { Link } from 'react-router-dom';
import { useIntl } from 'react-intl';
import locationsIcon from './locationsIcon.svg';
import classes from "./topMenu.module.css"

const TopMenu = () => {
    const { formatMessage } = useIntl();

    const addressesText = formatMessage({
        id: 'ourBranchesAddresses',
        defaultMessage: 'Branches'
    });
    const topMenuText = formatMessage({
        id: 'topMenuText',
        defaultMessage:
            'Shipping within: 48 hours | Warranty up to 10 years | Installment of your purchases'
    });

  return (
        <div className={classes.topMenu}>
            <Link to="/#branches" className={classes.locations}>
                <span>
                    <img src={locationsIcon} alt="locations-icon" />
                </span>
                <span>{addressesText}</span>
            </Link>
            <p>{topMenuText}</p>
            <StoreSwitcher />
        </div>  
        )
}

export default TopMenu