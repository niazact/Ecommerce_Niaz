import { useState } from "react";
import { Form, Row, Col, Button, Table, Card, Badge } from "react-bootstrap";
import {
  useDeleteSalesOrderMutation,
  useGetSalesOrdersQuery,
} from "../store/api/salesOrdApi";

const SalesOrderList = ({ onEdit, onView, onCreate }) => {
  const [filters, setFilters] = useState({
    status: "",
    customer: "",
    salesman: "",
  });

  const {
    data: orders = [],
    isLoading,
    refetch,
  } = useGetSalesOrdersQuery(filters);
  const [deleteSalesOrder] = useDeleteSalesOrderMutation();

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      try {
        await deleteSalesOrder(id).unwrap();
        refetch();
      } catch (error) {
        console.error("Error deleting order:", error);
        alert("Failed to delete order");
      }
    }
  };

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

  const handleViewClick = (order) => {
    if (!order || !order.id) {
      console.error("Invalid order data:", order);
      alert("Cannot view this order - data is invalid");
      return;
    }
    onView(order);
  };

  const handleEditClick = (order) => {
    if (!order || !order.id) {
      console.error("Invalid order data:", order);
      alert("Cannot edit this order - data is invalid");
      return;
    }
    onEdit(order);
  };

  return (
    <Card>
      <Card.Header>
        <div className="d-flex justify-content-between align-items-center">
          <h5>Sales Orders</h5>
          <Button variant="primary" onClick={onCreate}>
            Create New Order
          </Button>
        </div>
      </Card.Header>
      <Card.Body>
        <Row className="mb-3">
          <Col md={3}>
            <Form.Select
              value={filters.status}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, status: e.target.value }))
              }
            >
              <option value="">All Status</option>
              <option value="draft">Draft</option>
              <option value="confirmed">Confirmed</option>
              <option value="cancelled">Cancelled</option>
            </Form.Select>
          </Col>
        </Row>

        {isLoading ? (
          <div className="text-center">Loading orders...</div>
        ) : (
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>Order #</th>
                <th>Customer</th>
                <th>Salesman</th>
                <th>Order Date</th>
                <th>Total Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>{order.order_number}</td>
                  <td>{order.customer_name}</td>
                  <td>{order.salesman_name}</td>
                  <td>{order.order_date}</td>
                  <td>${parseFloat(order.total_amount).toFixed(2)}</td>
                  <td>
                    <Badge bg={getStatusVariant(order.status)}>
                      {order.status}
                    </Badge>
                  </td>
                  <td>
                    <div className="d-flex gap-1">
                      <Button
                        variant="info"
                        size="sm"
                        onClick={() => handleViewClick(order)}
                      >
                        View
                      </Button>
                      <Button
                        variant="warning"
                        size="sm"
                        onClick={() => handleEditClick(order)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDelete(order.id)}
                      >
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Card.Body>
    </Card>
  );
};

export default SalesOrderList;
