import React, { useState, useCallback } from 'react';
import { Plus, Minus } from 'react-feather';
import PropTypes from 'prop-types';
import defaultClasses from './accordionSectionForm.module.css';
import { useStyle } from '../../classify';

const AccordionSectionForm = ({ children }) => {
    const classes = useStyle(defaultClasses);
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleSection = useCallback(index => {
        setActiveIndex(prev => (prev === index ? null : index));
    }, []);

    return (
        <section className={classes.root}>
            {React.Children.map(children, (child, index) => {
                if (!React.isValidElement(child)) return null;

                return React.cloneElement(child, {
                    isActive: activeIndex === index,
                    onToggle: () => toggleSection(index),
                    index,
                    classes 
                });
            })}
        </section>
    );
};

const AccordionSection = ({ title, children, isActive, onToggle, classes }) => {
    return (
        <div className={classes.item}>
            <button type="button" className={classes.button} onClick={onToggle}>
                <span>{title}</span>
                <span className={classes.icon}>
                    {isActive ? <Minus size={18} /> : <Plus size={18} />}
                </span>
            </button>
            {isActive && <div className={classes.content}>{children}</div>}
        </div>
    );
};

AccordionSection.propTypes = {
    title: PropTypes.string.isRequired,
    children: PropTypes.node,
    isActive: PropTypes.bool,
    onToggle: PropTypes.func,
    classes: PropTypes.object
};

AccordionSectionForm.Section = AccordionSection;

export default AccordionSectionForm;
