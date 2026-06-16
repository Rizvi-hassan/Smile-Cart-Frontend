import { useContext } from "react";

import { Button } from "neetoui";
import { without } from "ramda";
import CartItemContext from "src/contexts/CartItemsContext";

const AddToCart = ({ slug }) => {
  const [cartItems, setCartItems] = useContext(CartItemContext);

  const handleClick = e => {
    e.preventDefault();
    e.stopPropagation();
    // setIsInCart(prev => !prev);
    setCartItems(prevCartItems =>
      prevCartItems.includes(slug)
        ? without([slug], cartItems)
        : [slug, ...cartItems]
    );
  };

  return (
    <Button
      label={cartItems.includes(slug) ? "Remove from cart" : "Add to Cart"}
      size="large"
      onClick={handleClick}
    />
  );
};

export default AddToCart;
