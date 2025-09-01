import React from 'react';
import { bool, func, string } from 'prop-types';
import { Search as SearchIcon, X as ClearIcon } from 'react-feather';
import { useSearchField } from '@magento/peregrine/lib/talons/SearchBar';

import Icon from '../Icon';
import TextInput from '../TextInput';
import Trigger from '../Trigger';

const clearIcon = <Icon src={ClearIcon} size={24} />;
const searchIcon = <Icon src={SearchIcon} size={24} />;

const SearchField = props => {
    const {
        isSearchOpen,
        onChange,
        onFocus,
        addLabel,
        placeholder,
        onSearchClick,
        isAutocompleteOpen
    } = props;

    const { inputRef, resetForm, value } = useSearchField({ isSearchOpen });

    const handleClear = () => {
        resetForm();
    };

    const resetButton = isAutocompleteOpen && (
        <Trigger action={handleClear} addLabel={addLabel}>
            {clearIcon}
        </Trigger>
    );

    const searchButton = (
        <Trigger action={() => onSearchClick(value)} addLabel="Search">
            {searchIcon}
        </Trigger>
    );

    return (
        <TextInput
            id="search_query"
            after={resetButton}
            before={searchButton}
            field="search_query"
            data-cy="SearchField-textInput"
            onFocus={onFocus}
            onValueChange={onChange}
            forwardedRef={inputRef}
            placeholder={placeholder}
        />
    );
};

export default SearchField;

SearchField.propTypes = {
    onChange: func,
    onFocus: func,
    placeholder: string,
    onSearchClick: func,
    setIsAutoCompleteOpen: func,
    isAutocompleteOpen: bool
};
