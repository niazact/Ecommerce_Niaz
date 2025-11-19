import React, { useEffect } from "react";
import { Card, Table, Badge, Alert, Button, Row, Col } from "react-bootstrap";
import { useGetSalesOrderQuery } from "../store/api/salesOrdApi";

const ViewOrder = ({ orderId, onCancel }) => {
  const { data: order, isLoading, error } = useGetSalesOrderQuery(orderId);

  console.log("order: ", order);

  if (isLoading) {
    return <div className="text-center">Loading order details...</div>;
  }

  if (error) {
    return (
      <Alert variant="danger">
        Error loading order: {error.data?.detail || "Unknown error"}
        <Button variant="primary" className="ms-3" onClick={onCancel}>
          Back to List
        </Button>
      </Alert>
    );
  }

  if (!order) {
    return (
      <Alert variant="warning">
        No order data found.
        <Button variant="primary" className="ms-3" onClick={onCancel}>
          Back to List
        </Button>
      </Alert>
    );
  }

  const getStatusVariant = (status) => {
    switch (status) {
      case "confirmed":
        return "success";
      case "cancelled":
        return "danger";
      default:
        return "secondary";
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4>View Order: {order.order_number}</h4>
        <Button variant="secondary" onClick={onCancel}>
          Back to List
        </Button>
      </div>

      {/* Order Header */}
      <Card className="mb-4">
        <Card.Header>
          <h5>Order Information</h5>
        </Card.Header>
        <Card.Body>
          <Row>
            <Col md={6}>
              <strong>Order Number:</strong> {order.order_number}
              <br />
              <strong>Customer:</strong> {order.customer_name}
              <br />
              <strong>Salesman:</strong> {order.salesman_name}
              <br />
            </Col>
            <Col md={6}>
              <strong>Order Date:</strong> {order.order_date}
              <br />
              <strong>Status:</strong>{" "}
              <Badge bg={getStatusVariant(order.status)}>{order.status}</Badge>
              <br />
              <strong>Total Amount:</strong> $
              {parseFloat(order.total_amount).toFixed(2)}
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Order Items */}
      <Card>
        <Card.Header>
          <h5>Order Items</h5>
        </Card.Header>
        <Card.Body>
          {order.order_items && order.order_items.length > 0 ? (
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Quantity</th>
                  <th>Unit Price</th>
                  <th>Discount %</th>
                  <th>Tax %</th>
                  <th>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {order.order_items.map((item, index) => (
                  <tr key={index}>
                    <td>
                      {item.product_code} - {item.product_name}
                    </td>
                    <td>{item.quantity}</td>
                    <td>${parseFloat(item.unit_price).toFixed(2)}</td>
                    <td>{parseFloat(item.discount_percent).toFixed(2)}%</td>
                    <td>{parseFloat(item.tax_percent).toFixed(2)}%</td>
                    <td>${parseFloat(item.subtotal).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan="5" className="text-end">
                    <strong>Total:</strong>
                  </td>
                  <td>
                    <strong>
                      ${parseFloat(order.total_amount).toFixed(2)}
                    </strong>
                  </td>
                </tr>
              </tfoot>
            </Table>
          ) : (
            <Alert variant="info">No items found in this order.</Alert>
          )}
        </Card.Body>
      </Card>
    </div>
  );
};

export default ViewOrder;
