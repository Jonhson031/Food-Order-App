import { useContext, useActionState } from 'react';
import Modal from './Modal.jsx';
import { currencyFormatter } from '../utils/formatting.js';
import { CartContext } from '../store/CartContext.jsx';
import { UserProgressContext } from '../store/UserProgressContextProvider.jsx';
import Input from './Input.jsx';
import useHttp from '../hooks/useHttp.js';

const requestConfig = {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
};

export default function Checkout() {
  const { items, clearCart } = useContext(CartContext);
  const { progress, hideCheckout } = useContext(UserProgressContext);
  const totalPrice = items.reduce((acc, curr) => acc + curr.price * curr.quantity, 0);

  const { data, error, sendRequest, clearData } = useHttp(
    'http://localhost:3000/orders',
    requestConfig,
  );

  function handleFinish() {
    hideCheckout();
    clearCart();
    clearData();
  }

  async function checkoutAction(prevState, fd) {
    const customerData = Object.fromEntries(fd.entries()); // { email: test@example.com }

    await sendRequest(
      JSON.stringify({
        order: {
          items,
          customer: customerData,
        },
      }),
    );
  }

  const [formState, formAction, isPending] = useActionState(checkoutAction, null);

  function handleCloseCheckout() {
    hideCheckout();
  }

  if (data && !error) {
    return (
      <Modal title="Success" isOpen={progress === 'checkout'} onClose={handleFinish}>
        <p>Your order was submitted successfully.</p>
        <p>We will get back to you with more details via email within the next few minutes.</p>
        <p className="modal-actions">
          <button className="checkout-btn" onClick={handleFinish}>
            Okay
          </button>
        </p>
      </Modal>
    );
  }

  if (progress === 'checkout') {
    return (
      <Modal
        isOpen={progress === 'checkout'}
        title="Checkout"
        onClose={progress === 'checkout' ? handleCloseCheckout : null}
      >
        <form action={formAction}>
          <Input label="Full Name" input="name" placeholder="First and last name" />
          <Input
            label="E-Mail Address"
            input="email"
            placeholder="Input your e-mail address here"
            type="email"
          />
          <Input label="Street" input="street" placeholder="Street Address" />
          <div className="control-row">
            <Input label="City" input="city" placeholder="e.g Chicago" />
            <Input label="Postal Code" input="postal-code" placeholder="e.g 60601" />
          </div>
          <div className="modal-actions">
            <p className="cart-total">Total Amount: {currencyFormatter.format(totalPrice)}</p>
            <button type="submit" disabled={isPending} className="button">
              {isPending ? 'Submitting Order...' : 'Submit Order'}{' '}
            </button>
          </div>
        </form>
      </Modal>
    );
  }
}
