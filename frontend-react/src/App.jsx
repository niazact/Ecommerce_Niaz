import Header from "./components/Header";
import Footer from "./components/Footer";
import { Container } from "react-bootstrap";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomeScreen from "./screens/HomeScreen";
import ProductScreen from "./screens/ProductScreen";
import CartScreen from "./screens/CartScreen";
import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from "./screens/RegisterScreen";
import ProfileScreen from "./screens/ProfileScreen";
import ShippingScreen from "./screens/ShippingScreen";
import PaymentScreen from "./screens/PaymentScreen";
import PlaceOrderScreen from "./screens/PlaceOrderScreen";
import OrderScreen from "./screens/OrderScreen";
import UserListScreen from "./screens/UserListScreen";
import UserScreen from "./screens/UserScreen";
import ProductListScreen from "./screens/ProductListScreen";
import ProductUpdateScreen from "./screens/ProductUpdateScreen";
import SalesOrderScreen from "./screens/SalesOrderScreen";

function App() {
  return (
    <>
      <Router>
        <Header />
        <main className="container py-2">
          <Routes>
            <Route path="/" Component={HomeScreen} exact />
            <Route path="products/:id" Component={ProductScreen} />
            <Route path="cart/:id?" Component={CartScreen} />
            <Route path="login/" Component={LoginScreen} />
            <Route path="/salesorders" element={<SalesOrderScreen />} />
            <Route path="register/" Component={RegisterScreen} />
            <Route path="profile/" Component={ProfileScreen} />
            <Route path="shipping/" Component={ShippingScreen} />
            <Route path="payment/" Component={PaymentScreen} />
            <Route path="placeorder/" Component={PlaceOrderScreen} />
            <Route path="Orders/:id" Component={OrderScreen} />
            <Route path="users/edit/:id" Component={UserScreen} />
            <Route path="/admin/users" Component={UserListScreen} />
            <Route path="/admin/products" Component={ProductListScreen} />
            <Route
              path="/products/update/:id"
              Component={ProductUpdateScreen}
            />
          </Routes>
        </main>
        <Footer />
      </Router>
    </>
  );
}

export default App;
