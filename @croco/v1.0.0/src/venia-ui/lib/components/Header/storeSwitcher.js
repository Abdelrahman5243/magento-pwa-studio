import React,{useEffect} from 'react';
import { shape, string } from 'prop-types';

import { useStoreSwitcher } from '@magento/peregrine/lib/talons/Header/useStoreSwitcher';
import { availableRoutes } from '@magento/venia-ui/lib/components/Routes/routes';

import { useStyle } from '../../classify';
import defaultClasses from './storeSwitcher.module.css';
import Shimmer from './storeSwitcher.shimmer';
import arLangIcon from './ar-lang.svg';
import enLangIcon from './en-lang.svg';

const StoreSwitcher = props => {
    const {
        availableStores,
        currentGroupName,
        currentStoreName,
        handleSwitchStore,
        storeGroups,
        storeMenuTriggerRef,
        storeMenuIsOpen
    } = useStoreSwitcher({ availableRoutes });
    
    const classes = useStyle(defaultClasses, props.classes);

    if (!availableStores) return <Shimmer />;

    if (availableStores.size <= 1) return null;

    const hasOnlyOneGroup = storeGroups.size === 1;
    const storeNames = [];
    storeGroups.forEach(group => {
        group.forEach(({ storeName }) => {
            storeNames.push(storeName);
        });
    });

    let triggerLabel;
    if (hasOnlyOneGroup) {
        triggerLabel = `${currentStoreName}`;
    } else {
        triggerLabel = `${currentGroupName} - ${currentStoreName}`;
    }

    // useEffect(() => {
    //     if (currentStoreName?.toLowerCase().includes('arabic')) {
    //         document.documentElement.setAttribute('dir', 'rtl');
    //     } else {
    //         document.documentElement.setAttribute('dir', 'ltr');
    //     }
    // }, [currentStoreName]);

    return (
        <div className={classes.root} data-cy="StoreSwitcher-root">
            <button
                data-cy="StoreSwitcher-triggerButton"
                className={classes.trigger}
                aria-label={currentStoreName}
                onClick={() =>
                    handleSwitchStore(triggerLabel === 'arabic' ? 'default' : 'arabic')
                }
                ref={storeMenuTriggerRef}
                aria-expanded={storeMenuIsOpen}
            >
                <span>{triggerLabel === 'arabic' ? 'EN' : 'AR'}</span>
                <span>
                    <img
                        src={
                            triggerLabel === 'arabic' ? enLangIcon : arLangIcon
                        }
                        alt="lang-icon"
                    />
                </span>
            </button>
        </div>
    );
};

export default StoreSwitcher;

StoreSwitcher.propTypes = {
    classes: shape({
        groupList: string,
        groups: string,
        menu: string,
        menu_open: string,
        menuItem: string,
        root: string,
        trigger: string
    })
};
