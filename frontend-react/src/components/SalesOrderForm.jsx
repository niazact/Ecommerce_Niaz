import React, { useEffect } from "react";
import { Form, Row, Col, Button, Table, Card, Alert } from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import ProductSearch from "./ProductSearch";

import {
  setCurrentOrder,
  updateFormData,
  addOrderItem,
  updateOrderItem,
  removeOrderItem,
  setErrors,
  setIsSubmitting,
  resetForm,
} from "../store/slices/salesOrderSlice";

import {
  useGetCustomersQuery,
  useGetSalesmenQuery,
  useCreateSalesOrderMutation,
  useUpdateSalesOrderMutation,
} from "../store/api/salesOrdApi";

const SalesOrderForm = ({ onSave, onCancel }) => {
  const dispatch = useDispatch();
  const { currentOrder, formData, orderItems, errors, isSubmitting } =
    useSelector((state) => state.salesOrder);

  const { data: customers = [] } = useGetCustomersQuery();
  const { data: salesmen = [] } = useGetSalesmenQuery();

  const [createSalesOrder] = useCreateSalesOrderMutation();
  const [updateSalesOrder] = useUpdateSalesOrderMutation();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    dispatch(updateFormData({ [name]: value }));
  };

  const handleProductSelect = (product) => {
    dispatch(addOrderItem(product));
  };

  const handleUpdateOrderItem = (index, field, value) => {
    dispatch(updateOrderItem({ index, field, value }));
  };

  const handleRemoveOrderItem = (index) => {
    dispatch(removeOrderItem(index));
  };

  const calculateOrderTotal = () => {
    return orderItems.reduce((total, item) => total + (item.subtotal || 0), 0);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.customer) newErrors.customer = "Customer is required";
    if (!formData.salesman) newErrors.salesman = "Salesman is required";
    if (!formData.order_date) newErrors.order_date = "Order date is required";
    if (orderItems.length === 0)
      newErrors.orderItems = "At least one product is required";

    dispatch(setErrors(newErrors));
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    dispatch(setIsSubmitting(true));

    try {
      const orderData = {
        ...formData,
        order_items: orderItems.map((item) => ({
          product: item.product,
          quantity: item.quantity,
          unit_price: item.unit_price,
          discount_percent: item.discount_percent,
          tax_percent: item.tax_percent,
        })),
      };

      let result;
      if (currentOrder && currentOrder.id) {
        console.log("in edit order", orderData);
        result = await updateSalesOrder({ id: currentOrder.id, ...orderData });
      } else {
        console.log("in create order", orderData);
        result = await createSalesOrder(orderData);
      }

      if (result.data) {
        dispatch(resetForm());
        onSave(result.data);
      } else if (result.error) {
        dispatch(
          setErrors({ submit: "Failed to save order. Please try again." })
        );
      }
    } catch (error) {
      dispatch(
        setErrors({ submit: "Failed to save order. Please try again." })
      );
    } finally {
      dispatch(setIsSubmitting(false));
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Card className="mb-4">
        <Card.Header>
          <h5>Order Header</h5>
        </Card.Header>
        <Card.Body>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Customer *</Form.Label>
                <Form.Select
                  name="customer"
                  value={formData.customer}
                  onChange={handleInputChange}
                  isInvalid={!!errors.customer}
                >
                  <option value="">Select Customer</option>
                  {customers.map((customer) => (
                    <option key={customer.id} value={customer.id}>
                      {customer.code} - {customer.name}
                    </option>
                  ))}
                </Form.Select>
                <Form.Control.Feedback type="invalid">
                  {errors.customer}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Salesman *</Form.Label>
                <Form.Select
                  name="salesman"
                  value={formData.salesman}
                  onChange={handleInputChange}
                  isInvalid={!!errors.salesman}
                >
                  <option value="">Select Salesman</option>
                  {salesmen.map((salesman) => (
                    <option key={salesman.id} value={salesman.id}>
                      {salesman.employee_id} - {salesman.full_name}
                    </option>
                  ))}
                </Form.Select>
                <Form.Control.Feedback type="invalid">
                  {errors.salesman}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Order Date *</Form.Label>
                <Form.Control
                  type="date"
                  name="order_date"
                  value={formData.order_date}
                  onChange={handleInputChange}
                  isInvalid={!!errors.order_date}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.order_date}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Status</Form.Label>
                <Form.Select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                >
                  <option value="draft">Draft</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="cancelled">Cancelled</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      <Card className="mb-4">
        <Card.Header>
          <h5>Order Items</h5>
        </Card.Header>
        <Card.Body>
          <div className="mb-3">
            <Form.Label>Search and Add Product</Form.Label>
            <ProductSearch onProductSelect={handleProductSelect} />
            {errors.orderItems && (
              <Form.Text className="text-danger">{errors.orderItems}</Form.Text>
            )}
          </div>

          {orderItems.length > 0 && (
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Quantity</th>
                  <th>Unit Price</th>
                  <th>Discount %</th>
                  <th>Tax %</th>
                  <th>Subtotal</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orderItems.map((item, index) => (
                  <tr key={index}>
                    <td>
                      {item.product_code} - {item.product_name}
                    </td>
                    <td style={{ width: "120px" }}>
                      <Form.Control
                        type="number"
                        step="0.01"
                        min="0.01"
                        value={item.quantity}
                        onChange={(e) =>
                          handleUpdateOrderItem(
                            index,
                            "quantity",
                            e.target.value
                          )
                        }
                      />
                    </td>
                    <td style={{ width: "140px" }}>
                      <Form.Control
                        type="number"
                        step="0.01"
                        min="0"
                        value={item.unit_price}
                        onChange={(e) =>
                          handleUpdateOrderItem(
                            index,
                            "unit_price",
                            e.target.value
                          )
                        }
                      />
                    </td>
                    <td style={{ width: "120px" }}>
                      <Form.Control
                        type="number"
                        step="0.01"
                        min="0"
                        max="100"
                        value={item.discount_percent}
                        onChange={(e) =>
                          handleUpdateOrderItem(
                            index,
                            "discount_percent",
                            e.target.value
                          )
                        }
                      />
                    </td>
                    <td style={{ width: "120px" }}>
                      <Form.Control
                        type="number"
                        step="0.01"
                        min="0"
                        max="100"
                        value={item.tax_percent}
                        onChange={(e) =>
                          handleUpdateOrderItem(
                            index,
                            "tax_percent",
                            e.target.value
                          )
                        }
                      />
                    </td>
                    <td> ${(parseFloat(item.subtotal) || 0).toFixed(2)}</td>

                    <td style={{ width: "100px" }}>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleRemoveOrderItem(index)}
                      >
                        Remove
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan="5" className="text-end">
                    <strong>Total:</strong>
                  </td>
                  <td>'test'</td>
                  <td></td>
                </tr>
              </tfoot>
            </Table>
          )}
        </Card.Body>
      </Card>

      {errors.submit && (
        <Alert variant="danger" className="mb-3">
          {errors.submit}
        </Alert>
      )}

      <div className="d-flex gap-2 justify-content-end">
        <Button variant="secondary" onClick={onCancel} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button variant="primary" type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? "Saving..."
            : currentOrder
            ? "Update Order"
            : "Create Order"}
        </Button>
      </div>
    </Form>
  );
};

export default SalesOrderForm;
