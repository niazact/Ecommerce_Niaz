import React, { useState } from "react";
import { Container, Tab, Tabs } from "react-bootstrap";
import { setCurrentOrder, resetForm } from "../store/slices/salesOrderSlice";
import SalesOrderList from "../components/SalesOrderList";
import SalesOrderForm from "../components/SalesOrderForm";
import { useDispatch } from "react-redux";
import ViewOrder from "./ViewOrder";

function SalesOrderScreen() {
  const [activeTab, setActiveTab] = useState("list");
  const [viewOrderId, setViewOrderId] = useState(null);
  const [editingOrder, setEditingOrder] = useState(null);
  const dispatch = useDispatch();

  const handleCreate = () => {
    dispatch(resetForm());
    setActiveTab("create");
    setViewOrderId(null);
    setEditingOrder(null);
  };

  const handleEdit = (order) => {
    if (order && order.id) {
      dispatch(setCurrentOrder(order));
      setEditingOrder(order);
      setActiveTab("edit");
      setViewOrderId(null);
    } else {
      console.error("Invalid order for editing:", order);
      alert("Cannot edit this order - invalid data");
    }
  };

  const handleView = (order) => {
    if (order && order.id) {
      setViewOrderId(order.id);
      setActiveTab("view");
      setEditingOrder(null);
    } else {
      console.error("Invalid order for viewing:", order);
      alert("Cannot view this order - invalid data");
    }
  };

  const handleSave = (savedOrder) => {
    setActiveTab("list");
    setViewOrderId(null);
    setEditingOrder(null);
    dispatch(resetForm());
  };

  const handleCancel = () => {
    setActiveTab("list");
    setViewOrderId(null);
    setEditingOrder(null);
    dispatch(resetForm());
  };

  return (
    <Container fluid className="py-4">
      <h1 className="mb-4">Sales Order Management</h1>

      <Tabs
        activeKey={activeTab}
        onSelect={(tab) => {
          setActiveTab(tab);
          if (tab === "list") {
            setViewOrderId(null);
            setEditingOrder(null);
            dispatch(resetForm());
          }
        }}
      >
        <Tab eventKey="list" title="Order List">
          <SalesOrderList
            onEdit={handleEdit}
            onView={handleView}
            onCreate={handleCreate}
          />
        </Tab>

        <Tab eventKey="create" title="Create Order">
          <SalesOrderForm onSave={handleSave} onCancel={handleCancel} />
        </Tab>

        <Tab eventKey="edit" title="Edit Order">
          {editingOrder ? (
            <SalesOrderForm onSave={handleSave} onCancel={handleCancel} />
          ) : (
            <div className="text-center p-4">
              <p>No order selected for editing.</p>
              <button
                className="btn btn-primary"
                onClick={() => setActiveTab("list")}
              >
                Back to List
              </button>
            </div>
          )}
        </Tab>

        <Tab eventKey="view" title="View Order">
          {viewOrderId ? (
            <ViewOrder orderId={viewOrderId} onCancel={handleCancel} />
          ) : (
            <div className="text-center p-4">
              <p>No order selected for viewing.</p>
              <button
                className="btn btn-primary"
                onClick={() => setActiveTab("list")}
              >
                Back to List
              </button>
            </div>
          )}
        </Tab>
      </Tabs>
    </Container>
  );
}
export default SalesOrderScreen;
