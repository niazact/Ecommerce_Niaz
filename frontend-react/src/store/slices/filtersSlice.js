// store/slices/filtersSlice.js
import { createSlice } from "@reduxjs/toolkit";

// Load filters from localStorage
const loadFiltersFromStorage = () => {
  try {
    const savedFilters = localStorage.getItem("productFilters");
    return savedFilters ? JSON.parse(savedFilters) : {};
  } catch {
    return {};
  }
};

const initialState = {
  name: "",
  category: "",
  min_Price: "",
  max_Price: "",
  inStock: "",
  page: 1,
  pageSize: 4,
  ...loadFiltersFromStorage(),
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setName: (state, action) => {
      state.name = action.payload;
      state.page = 1; // Reset to first page when search changes
      saveFiltersToStorage(state);
    },
    setCategory: (state, action) => {
      state.category = action.payload;
      state.page = 1;
      saveFiltersToStorage(state);
    },
    setMinPrice: (state, action) => {
      state.min_Price = action.payload;
      state.page = 1;
      saveFiltersToStorage(state);
    },
    setMaxPrice: (state, action) => {
      state.max_Price = action.payload;
      state.page = 1;
      saveFiltersToStorage(state);
    },
    setInStock: (state, action) => {
      state.inStock = action.payload;
      state.page = 1;
      saveFiltersToStorage(state);
    },
    setPage: (state, action) => {
      state.page = action.payload;
      saveFiltersToStorage(state);
    },
    setPageSize: (state, action) => {
      state.pageSize = action.payload;
      state.page = 1;
      saveFiltersToStorage(state);
    },
    setRemoveFilter: (state, action) => {
      const data = action.payload;
      if (data === "inStock") state.inStock = "";
      else if (data === "min_Price") state.min_Price = "";
      else if (data == "max_Price") state.max_Price = "";
      else if (data == "name") state.name = "";
      else state.category = "";
    },
    setNewFilters: (state, action) => {
      const data = action.payload;
      state.name = data.name;
      state.category = data.category;
      state.min_Price = data.min_Price;
      state.max_Price = data.Max_price;
      state.inStock = data.inStock;
      state.page = 1;
    },
    resetFilters: (state) => {
      state.name = "";
      state.category = "";
      state.min_Price = "";
      state.max_Price = "";
      state.inStock = "";
      state.page = 1;
      state.pageSize = 4;
      localStorage.removeItem("productFilters");
    },
  },
});

// Helper function to save filters to localStorage
const saveFiltersToStorage = (filters) => {
  try {
    const { page, pageSize, ...persistentFilters } = filters;
    localStorage.setItem("productFilters", JSON.stringify(persistentFilters));
  } catch (error) {
    console.warn("Could not save filters to localStorage:", error);
  }
};

export const {
  setName,
  setCategory,
  setMinPrice,
  setMaxPrice,
  setInStock,
  setPage,
  setPageSize,
  resetFilters,
  setRemoveFilter,
  setNewFilters,
} = filtersSlice.actions;

export default filtersSlice.reducer;
