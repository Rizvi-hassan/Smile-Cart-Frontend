import { NavLink, Route, Switch, Redirect } from "react-router-dom";

import "./App.css";

// eslint-disable-next-line import/order
import ProductList from "components/ProductList";
// eslint-disable-next-line import/order
import Product from "components/Product";
// eslint-disable-next-line import/order
import PageNotFound from "components/commons/PageNotFound";
// eslint-disable-next-line import/extensions

const App = () => (
  <>
    <div className="flex space-x-2">
      <NavLink exact activeClassName="underline font-bold" to="/">
        Home
      </NavLink>
      <NavLink exact activeClassName="underline font-bold" to="/product">
        Product
      </NavLink>
    </div>
    <Switch>
      <Route exact component={ProductList} path="/products" />
      <Route exact component={Product} path="/products/:slug" />
      <Redirect exact from="/" to="/products" />
      <Route component={PageNotFound} path="*" />
    </Switch>
  </>
);

export default App;
