/* eslint-disable import/order */
import { NavLink, Route, Switch, Redirect } from "react-router-dom";

import "./App.css";

import ProductList from "components/ProductList/Index";
import Product from "components/Product/Product";
import PageNotFound from "components/commons/PageNotFound";
import routes from "routes";
import CartItemContext from "./contexts/CartItemsContext";
import { useState } from "react";

const App = () => {
  const [cartItems, setCartItems] = useState([]);

  return (
    <CartItemContext.Provider value={[cartItems, setCartItems]}>
      <div className="flex space-x-2">
        <NavLink exact activeClassName="underline font-bold" to="/">
          Home
        </NavLink>
        <NavLink exact activeClassName="underline font-bold" to="/product">
          Product
        </NavLink>
      </div>
      <Switch>
        <Route exact component={ProductList} path={routes.products.index} />
        <Route exact component={Product} path={routes.products.show} />
        <Redirect exact from={routes.root} to={routes.products.index} />
        <Route component={PageNotFound} path="*" />
      </Switch>
    </CartItemContext.Provider>
  );
};

export default App;
