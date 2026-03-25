import { useContext } from 'react';
import Modal from './Modal.jsx';
import { currencyFormatter } from '../utils/formatting.js';
import { CartContext } from '../store/CartContext.jsx';
import { UserProgressContext } from '../store/UserProgressContextProvider.jsx';

export default function Cart() {
  const { items, addToCart, removeItem } = useContext(CartContext);
  const { progress, showCheckout, hideCart } = useContext(UserProgressContext);
  const totalPrice = items.reduce((acc, curr) => acc + curr.price * curr.quantity, 0);

  function handleCloseCart() {
    hideCart();
  }

  function handleGoToCheckout() {
    showCheckout();
  }

  function handleAddItemToCart(item) {
    addToCart(item);
  }

  function handleRemoveItem(id) {
    removeItem(id);
  }

  if (progress === 'cart') {
    return (
      <Modal
        isOpen={progress === 'cart'}
        title="Your Cart"
        onClose={progress === 'cart' ? handleCloseCart : null}
      >
        {items.length < 1 && <p className="center">Your Cart is Empty!</p>}
        {items.length >= 1 && (
          <>
            <ul>
              {items.map((item) => (
                <li className="cart-item" key={item.id}>
                  <p>
                    {item.name} - {item.quantity} x {currencyFormatter.format(item.price)}
                  </p>
                  <div className="cart__item-quantity">
                    <button onClick={() => handleRemoveItem(item.id)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => handleAddItemToCart(item)}>+</button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="modal-actions">
              <p className="cart-total">Total: {currencyFormatter.format(totalPrice)}</p>
              <button onClick={handleGoToCheckout} className="button">
                Go to Checkout
              </button>
            </div>
          </>
        )}
      </Modal>
    );
  }
}
