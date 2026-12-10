import { products } from './data/products.js';
import { formatPrice } from './utils/format.js';

function App() {
  return (
    <div className="container section">
      <h1 className='text-gradient'>{products.length} produits</h1>
      <ul style={{marginTop: '1rem'}}>
        {products.slice(0, 5).map((p) => (
          <li key={p.id}>
            {p.emoji} {p.name} - {formatPrice(p.price)}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App