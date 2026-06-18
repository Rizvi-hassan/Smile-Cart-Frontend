/* eslint-disable import/order */
import { Route, Switch, Redirect } from "react-router-dom";

import "./App.css";
import Cart from "./components/Cart";

import ProductList from "components/ProductList/Index";
import Product from "components/Product/Product";
import PageNotFound from "components/commons/PageNotFound";
import routes from "routes";
import Checkout from "components/Checkout";

const App = () => (
  <Switch>
    <Route exact component={ProductList} path={routes.products.index} />
    <Route exact component={Product} path={routes.products.show} />
    <Route exact component={Cart} path={routes.cart} />
    <Redirect exact from={routes.root} to={routes.products.index} />
    <Route exact component={Checkout} to={routes.checkout} />
    <Route component={PageNotFound} path="*" />
  </Switch>
);

export default App;
