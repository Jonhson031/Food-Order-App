import { useContext } from 'react';
import logo from '../assets/logo.jpg';
import { CartContext } from '../store/CartContext.jsx';
import { UserProgressContext } from '../store/UserProgressContextProvider.jsx';

export default function Header() {
  const { items } = useContext(CartContext);
  const { showCart } = useContext(UserProgressContext);

  const counter = items.reduce((acc, cur) => acc + cur.quantity, 0);

  function handleShowCart() {
    showCart();
  }

  return (
    <header id="main-header">
      <div id="title">
        <img src={logo} alt="Logo" />
        <h1>ReactFood</h1>
      </div>
      <button onClick={handleShowCart} className="text-button">
        Cart ({counter ? counter : 0})
      </button>
    </header>
  );
}
