import { useState, useEffect } from 'react'
import './App.css'

// Product interface
interface Product {
  id: number
  name: string
  price: number
  image: string
  description: string
}

// Cart item interface
interface CartItem extends Product {
  quantity: number
}

function App() {
  const [products] = useState<Product[]>([
    { id: 1, name: 'Wireless Headphones', price: 99.99, image: '🎧', description: 'High-quality wireless headphones with noise cancellation' },
    { id: 2, name: 'Smart Watch', price: 199.99, image: '⌚', description: 'Fitness tracking smartwatch with heart rate monitor' },
    { id: 3, name: 'Laptop', price: 899.99, image: '💻', description: 'Powerful laptop for work and gaming' },
    { id: 4, name: 'Phone Case', price: 29.99, image: '📱', description: 'Protective case for your smartphone' },
    { id: 5, name: 'Bluetooth Speaker', price: 79.99, image: '🔊', description: 'Portable wireless speaker with great sound' },
    { id: 6, name: 'Tablet', price: 349.99, image: '📱', description: 'Versatile tablet for work and entertainment' }
  ])

  const [cart, setCart] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isOnline, setIsOnline] = useState(navigator.onLine)

  // PWA installation
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null)
  const [isInstallable, setIsInstallable] = useState(false)

  useEffect(() => {
    // Listen for PWA install prompt
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault()
      setDeferredPrompt(e)
      setIsInstallable(true)
    })

    // Listen for online/offline status
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  const addToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id)
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prevCart, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (productId: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId))
  }

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    )
  }

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  const handleInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt()
      await deferredPrompt.userChoice
      setDeferredPrompt(null)
      setIsInstallable(false)
    }
  }

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <h1>🛒 Ecommerce PWA</h1>
        <div className="header-controls">
          <div className={`status ${isOnline ? 'online' : 'offline'}`}>
            {isOnline ? '🟢 Online' : '🔴 Offline'}
          </div>
          <button
            className="cart-button"
            onClick={() => setIsCartOpen(!isCartOpen)}
          >
            🛒 Cart ({cart.length})
          </button>
          {isInstallable && (
            <button className="install-button" onClick={handleInstall}>
              📱 Install App
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="main">
        {/* Products Grid */}
        <div className="products-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image">{product.image}</div>
              <h3 className="product-name">{product.name}</h3>
              <p className="product-description">{product.description}</p>
              <div className="product-price">${product.price.toFixed(2)}</div>
              <button
                className="add-to-cart-btn"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>

        {/* Shopping Cart Sidebar */}
        {isCartOpen && (
          <div className="cart-sidebar">
            <div className="cart-header">
              <h2>Shopping Cart</h2>
              <button
                className="close-cart"
                onClick={() => setIsCartOpen(false)}
              >
                ✕
              </button>
            </div>
            <div className="cart-items">
              {cart.length === 0 ? (
                <p className="empty-cart">Your cart is empty</p>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="cart-item">
                    <div className="cart-item-info">
                      <span className="cart-item-image">{item.image}</span>
                      <div>
                        <h4>{item.name}</h4>
                        <p>${item.price.toFixed(2)} each</p>
                      </div>
                    </div>
                    <div className="cart-item-controls">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                      <button
                        className="remove-btn"
                        onClick={() => removeFromCart(item.id)}
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="cart-total">
                <h3>Total: ${getTotalPrice().toFixed(2)}</h3>
                <button className="checkout-btn">Checkout</button>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© 2024 Ecommerce PWA. Progressive Web App Demo.</p>
        <p>Works offline and can be installed as an app!</p>
      </footer>
    </div>
  )
}

export default App

