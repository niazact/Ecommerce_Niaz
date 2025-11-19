import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  currentOrder: null,
  orderItems: [],
  formData: {
    customer: "",
    salesman: "",
    order_date: new Date().toISOString().split("T")[0],
    status: "draft",
  },
  errors: {},
  isSubmitting: false,
};

const salesOrderSlice = createSlice({
  name: "salesOrder",
  initialState,
  reducers: {
    setCurrentOrder: (state, action) => {
      state.currentOrder = action.payload;
      if (action.payload) {
        state.formData = {
          customer: action.payload.customer,
          salesman: action.payload.salesman,
          order_date: action.payload.order_date,
          status: action.payload.status,
        };
        state.orderItems = action.payload.order_items || [];
      }
    },
    updateFormData: (state, action) => {
      state.formData = { ...state.formData, ...action.payload };
    },
    setOrderItems: (state, action) => {
      state.orderItems = action.payload;
    },
    addOrderItem: (state, action) => {
      const existingItem = state.orderItems.find(
        (item) => item.product === action.payload.id
      );
      if (!existingItem) {
        state.orderItems.push({
          product: action.payload.id,
          product_code: action.payload.code,
          product_name: action.payload.name,
          quantity: 1,
          unit_price: parseFloat(action.payload.unit_price),
          discount_percent: 0,
          tax_percent: 0,
          subtotal: parseFloat(action.payload.unit_price),
        });
      }
    },
    updateOrderItem: (state, action) => {
      const { index, field, value } = action.payload;
      const item = { ...state.orderItems[index] };

      if (
        field === "quantity" ||
        field === "unit_price" ||
        field === "discount_percent" ||
        field === "tax_percent"
      ) {
        item[field] = parseFloat(value) || 0;
      }

      // Recalculate subtotal
      const discountAmount =
        (item.unit_price * item.quantity * item.discount_percent) / 100;
      const taxableAmount = item.unit_price * item.quantity - discountAmount;
      const taxAmount = (taxableAmount * item.tax_percent) / 100;
      item.subtotal = taxableAmount + taxAmount;

      state.orderItems[index] = item;
    },
    removeOrderItem: (state, action) => {
      state.orderItems = state.orderItems.filter(
        (_, i) => i !== action.payload
      );
    },
    setErrors: (state, action) => {
      state.errors = action.payload;
    },
    setIsSubmitting: (state, action) => {
      state.isSubmitting = action.payload;
    },
    resetForm: (state) => {
      state.currentOrder = null;
      state.orderItems = [];
      state.formData = {
        customer: "",
        salesman: "",
        order_date: new Date().toISOString().split("T")[0],
        status: "draft",
      };
      state.errors = {};
      state.isSubmitting = false;
    },
  },
});

export const {
  setCurrentOrder,
  updateFormData,
  setOrderItems,
  addOrderItem,
  updateOrderItem,
  removeOrderItem,
  setErrors,
  setIsSubmitting,
  resetForm,
} = salesOrderSlice.actions;

export default salesOrderSlice.reducer;
