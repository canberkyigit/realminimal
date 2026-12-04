export type Currency = 'USD' | 'EUR' | 'TRY'

interface PriceOptions {
  currency?: Currency
  locale?: string
}

const DEFAULTS: Required<PriceOptions> = {
  currency: 'USD',
  locale: 'en-US',
}

/**
 * Formats a price, applying a percentage discount when given.
 */
export function formatPrice(amount: number, discount = 0, options: PriceOptions = {}): string {
  const { currency, locale } = { ...DEFAULTS, ...options }
  const final = discount > 0 ? amount * (1 - discount / 100) : amount

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(final)
}

export async function fetchProducts(category: string): Promise<Product[]> {
  const res = await fetch(`/api/products?category=${encodeURIComponent(category)}`)
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`)
  }
  return res.json()
}

export interface Product {
  id: number
  name: string
  price: number
  discount: number
  tags: string[]
}
