import { useState } from 'react'
import { formatPrice } from '../lib/format'
import './ProductCard.css'

// A single product tile with a quick "add to cart" action
export default function ProductCard({ product, onAdd }) {
  const [added, setAdded] = useState(false)
  const isOnSale = product.discount > 0

  const handleAdd = () => {
    onAdd(product.id)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <article className="product-card">
      <img src={product.image} alt={product.name} loading="lazy" />

      <div className="product-card__body">
        <h3 className="product-card__title">{product.name}</h3>
        <p className="product-card__desc">{product.description}</p>

        <div className="product-card__footer">
          <span className={isOnSale ? 'price price--sale' : 'price'}>
            {formatPrice(product.price, product.discount)}
          </span>
          <button onClick={handleAdd} disabled={added}>
            {added ? 'Added ✓' : 'Add to cart'}
          </button>
        </div>
      </div>
    </article>
  )
}
