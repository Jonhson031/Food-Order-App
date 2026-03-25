import { useContext } from 'react';
import { currencyFormatter } from '../utils/formatting.js';
import { CartContext } from '../store/CartContext.jsx';

export default function Meal({ meal }) {
  const { addToCart } = useContext(CartContext);

  function handleAddItemToCart() {
    addToCart(meal);
  }

  return (
    <li className="meal-item">
      <article>
        <img src={`http://localhost:3000/${meal.image}`} alt={meal.name} />
        <div>
          <h3>{meal.name}</h3>
          <p className="meal-item-price">{currencyFormatter.format(meal.price)}</p>
          <p className="meal-item-description">{meal.description}</p>
        </div>
        <div className="meal-item-actions">
          <button className="button" onClick={handleAddItemToCart}>
            Add to Cart
          </button>
        </div>
      </article>
    </li>
  );
}
