import { Button } from "neetoui";

const AddToCart = ({ isInCart, toggleIsInCart }) => {
  const handleClick = e => {
    e.preventDefault();
    e.stopPropagation();
    // setIsInCart(prev => !prev);
    toggleIsInCart();
  };

  return (
    <Button
      label={isInCart ? "Remove from cart" : "Add to Cart"}
      size="large"
      onClick={handleClick}
    />
  );
};

export default AddToCart;
