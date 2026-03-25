import Meal from './Meal.jsx';
import useHttp from '../hooks/useHttp.js';
import Error from './Error.jsx';

const requestConfig = {};

export default function Meals() {
  const {
    data: meals,
    isLoading,
    error,
  } = useHttp('http://localhost:3000/meals', requestConfig, []);

  if (error) {
    return <Error title="Failed to Load Data" message={error} />;
  }

  if (isLoading) {
    return <p className="center">Loading meals...</p>;
  }

  return <ul id="meals">{meals && meals.map((meal) => <Meal key={meal.id} meal={meal} />)}</ul>;
}
