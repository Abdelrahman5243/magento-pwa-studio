import React from 'react';
import classes from './Specifications.module.css';

const Specifications = ({ color, size, sku }) => {
    return (
        <div className="specifications">
            <table className={classes.table}>
                <tbody>
                    {color && (
                        <tr className={classes.row}>
                            <td className={classes.table_row_title}>Color</td>
                            <td className={classes.table_row}>{color}</td>
                        </tr>
                    )}
                    {size && (
                        <tr className={classes.row}>
                            <td className={classes.table_row_title}>Size</td>
                            <td className={classes.table_row}>{size}</td>
                        </tr>
                    )}
                    {sku && (
                        <tr className={classes.row}>
                            <td className={classes.table_row_title}>SKU</td>
                            <td className={classes.table_row}>{sku}</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default Specifications;
