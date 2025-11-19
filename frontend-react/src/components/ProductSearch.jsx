import React, { useState, useEffect, useCallback } from "react";
import Select from "react-select";
import { useSearchProductsQuery } from "../store/api/salesOrdApi";
import debounce from "lodash/debounce";

const ProductSearch = ({ onProductSelect, disabled = false }) => {
  const [inputValue, setInputValue] = useState("");
  const [options, setOptions] = useState([]);

  const { data: searchResults, isLoading } = useSearchProductsQuery(
    inputValue,
    {
      skip: inputValue.length < 2,
    }
  );

  useEffect(() => {
    if (searchResults) {
      const productOptions = searchResults.map((product) => ({
        value: product.id,
        label: `${product.code} - ${product.name} - $${product.unit_price}`,
        product: product,
      }));
      setOptions(productOptions);
    }
  }, [searchResults]);

  const debouncedSearch = useCallback(
    debounce((value) => {
      setInputValue(value);
    }, 300),
    []
  );

  const handleInputChange = (value) => {
    debouncedSearch(value);
  };

  const handleChange = (selectedOption) => {
    if (selectedOption && onProductSelect) {
      onProductSelect(selectedOption.product);
    }
  };

  return (
    <Select
      options={options}
      onInputChange={handleInputChange}
      onChange={handleChange}
      isLoading={isLoading}
      isDisabled={disabled}
      placeholder="Search product by code or name..."
      noOptionsMessage={({ inputValue }) =>
        inputValue && inputValue.length < 2
          ? "Type at least 2 characters..."
          : "No products found"
      }
    />
  );
};

export default ProductSearch;
