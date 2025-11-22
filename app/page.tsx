'use client'

import { useState } from 'react'

interface Product {
  id: number
  name: string
  description: string
  price: number
  emoji: string
}

interface CartItem extends Product {
  quantity: number
}

const products: Product[] = [
  { id: 1, name: 'هاتف ذكي', description: 'هاتف ذكي بمواصفات عالية وكاميرا متطورة', price: 2500, emoji: '📱' },
  { id: 2, name: 'ساعة ذكية', description: 'ساعة ذكية لتتبع اللياقة البدنية والصحة', price: 800, emoji: '⌚' },
  { id: 3, name: 'سماعات لاسلكية', description: 'سماعات بجودة صوت نقية وإلغاء الضوضاء', price: 450, emoji: '🎧' },
  { id: 4, name: 'حاسوب محمول', description: 'حاسوب محمول قوي للعمل والألعاب', price: 4500, emoji: '💻' },
  { id: 5, name: 'كاميرا رقمية', description: 'كاميرا احترافية لالتقاط أفضل الصور', price: 3200, emoji: '📷' },
  { id: 6, name: 'جهاز لوحي', description: 'جهاز لوحي مثالي للقراءة والترفيه', price: 1800, emoji: '📟' },
  { id: 7, name: 'لوحة مفاتيح', description: 'لوحة مفاتيح ميكانيكية مريحة', price: 350, emoji: '⌨️' },
  { id: 8, name: 'فأرة لاسلكية', description: 'فأرة لاسلكية بدقة عالية', price: 150, emoji: '🖱️' },
  { id: 9, name: 'شاشة عرض', description: 'شاشة عالية الدقة للألعاب والعمل', price: 2200, emoji: '🖥️' },
]

export default function Home() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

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

  const updateQuantity = (id: number, change: number) => {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.id === id) {
          const newQuantity = item.quantity + change
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : item
        }
        return item
      }).filter(item => item.quantity > 0)
    })
  }

  const removeFromCart = (id: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id))
  }

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  const handleCheckout = () => {
    setShowSuccess(true)
    setCart([])
  }

  const closeSuccessAndCart = () => {
    setShowSuccess(false)
    setIsCartOpen(false)
  }

  return (
    <>
      <header>
        <div className="container">
          <div className="header-content">
            <div className="logo">🛍️ متجري</div>
            <button className="cart-button" onClick={() => setIsCartOpen(true)}>
              {getTotalItems() > 0 && <span className="cart-count">{getTotalItems()}</span>}
              🛒 السلة
            </button>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="container">
          <h1>مرحباً بك في متجرنا الإلكتروني</h1>
          <p>أفضل المنتجات بأفضل الأسعار</p>
        </div>
      </section>

      <main className="container">
        <div className="products-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <span>{product.emoji}</span>
              </div>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-footer">
                  <span className="product-price">{product.price} ر.س</span>
                  <button
                    className="add-to-cart-btn"
                    onClick={() => addToCart(product)}
                  >
                    إضافة للسلة
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {isCartOpen && (
        <div className="cart-modal" onClick={() => setIsCartOpen(false)}>
          <div className="cart-content" onClick={(e) => e.stopPropagation()}>
            {!showSuccess ? (
              <>
                <div className="cart-header">
                  <h2>سلة التسوق</h2>
                  <button className="close-btn" onClick={() => setIsCartOpen(false)}>×</button>
                </div>

                {cart.length === 0 ? (
                  <div className="empty-cart">
                    <div className="empty-cart-icon">🛒</div>
                    <p>السلة فارغة</p>
                  </div>
                ) : (
                  <>
                    <div className="cart-items">
                      {cart.map(item => (
                        <div key={item.id} className="cart-item">
                          <div className="cart-item-image">{item.emoji}</div>
                          <div className="cart-item-info">
                            <div className="cart-item-name">{item.name}</div>
                            <div className="cart-item-controls">
                              <button
                                className="quantity-btn"
                                onClick={() => updateQuantity(item.id, -1)}
                              >
                                −
                              </button>
                              <span className="quantity-display">{item.quantity}</span>
                              <button
                                className="quantity-btn"
                                onClick={() => updateQuantity(item.id, 1)}
                              >
                                +
                              </button>
                              <span className="cart-item-price">{item.price * item.quantity} ر.س</span>
                              <button
                                className="remove-btn"
                                onClick={() => removeFromCart(item.id)}
                              >
                                حذف
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="cart-summary">
                      <div className="cart-total">
                        <span>المجموع:</span>
                        <span>{getTotalPrice()} ر.س</span>
                      </div>
                      <button className="checkout-btn" onClick={handleCheckout}>
                        إتمام الطلب
                      </button>
                    </div>
                  </>
                )}
              </>
            ) : (
              <div className="success-message">
                <div className="success-icon">✅</div>
                <h2>تم إتمام الطلب بنجاح!</h2>
                <p>شكراً لك على الشراء من متجرنا</p>
                <button className="continue-btn" onClick={closeSuccessAndCart}>
                  متابعة التسوق
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <footer>
        <div className="container">
          <p>© 2024 متجري - جميع الحقوق محفوظة</p>
        </div>
      </footer>
    </>
  )
}
