
import React, { useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ShoppingCart,
  Search,
  MessageCircle,
  Leaf,
  Menu,
  X,
  Trash2,
  ArrowRight
} from 'lucide-react'
import './style.css'

const INSTAGRAM_URL = 'https://www.instagram.com/crunch_by_mom/'
const WHATSAPP_NUMBER = '919553217055'

const categories = [
  'All',
  'Vadiyalu',
  'Pachadulu',
  'Sweets',
  'Powders',
  'Snacks',
  'Wedding Orders'
]

const categoryTelugu = {
  All: 'అన్నీ',
  Vadiyalu: 'వడియాలు',
  Pachadulu: 'పచ్చళ్ళు',
  Sweets: 'స్వీట్లు',
  Powders: 'పొడులు',
  Snacks: 'చిరుతిళ్లు',
  'Wedding Orders': 'శుభకార్యాల ఆర్డర్లు'
}

const productTelugu = {
  'Aaviri Vadiyalu': 'ఆవిరి వడియాలు',
  'Curd Chillies': 'మజ్జిగ మిరపకాయలు',
  'Rice Vadiyalu': 'బియ్యం వడియాలు',
  'Black Gram Vadiyalu': 'మినప వడియాలు',
  'Onion Vadiyalu': 'ఉల్లిపాయ వడియాలు',
  'Pumpkin Vadiyalu': 'గుమ్మడికాయ వడియాలు',
  'Ash Gourd Vadiyalu': 'బూడిద గుమ్మడికాయ వడియాలు',
  Papad: 'అప్పడాలు',
  'Karam Podi': 'కారం పొడి',
  'Idli Podi': 'ఇడ్లీ పొడి',
  'Kandi Podi': 'కందిపొడి',
  'Curry Leaf Powder': 'కరివేపాకు పొడి',
  Gavvalu: 'గవ్వలు',
  Karapusa: 'కారప్పూస',
  'Rava Laddu': 'రవ్వ లడ్డు',
  'Bellam Gavvalu': 'బెల్లం గవ్వలు',
  Sunnundalu: 'సున్నుండలు',
  Ariselu: 'అరిసెలు',
  'Mango Pickle': 'మామిడికాయ పచ్చడి',
  'Lemon Pickle': 'నిమ్మకాయ పచ్చడి',
  'Gongura Pickle': 'గోంగూర పచ్చడి',
  'Tomato Pickle': 'టమాటా పచ్చడి'
}

const products = [
  {
    id: 1,
    name: 'Aaviri Vadiyalu',
    category: 'Vadiyalu',
    image: '/images/aaviri-vadiyalu.jpg',
    description: 'Traditional homemade Andhra vadiyalu.'
  },
  {
    id: 2,
    name: 'Curd Chillies',
    category: 'Vadiyalu',
    image: '/images/curd-chillies.jpg',
    description: 'Sun-dried curd chillies.'
  },
  {
    id: 3,
    name: 'Rice Vadiyalu',
    category: 'Vadiyalu',
    image: '/images/rice-vadiyalu.jpg',
    description: 'Crispy homemade rice vadiyalu.'
  },
  {
    id: 4,
    name: 'Black Gram Vadiyalu',
    category: 'Vadiyalu',
    image: '/images/black-gram-vadiyalu.jpg',
    description: 'Traditional minapa vadiyalu.'
  },
  {
    id: 5,
    name: 'Onion Vadiyalu',
    category: 'Vadiyalu',
    image: '/images/onion-vadiyalu.jpg',
    description: 'Homemade onion vadiyalu.'
  },
  {
    id: 6,
    name: 'Pumpkin Vadiyalu',
    category: 'Vadiyalu',
    image: '/images/pumpkin-vadiyalu.jpg',
    description: 'Homemade pumpkin vadiyalu.'
  },
  {
    id: 7,
    name: 'Pesara Vadiyalu',
    category: 'Vadiyalu',
    image: '/images/pesara-vadiyalu.jpg',
    description: 'Traditional ash gourd vadiyalu.'
  },
  {
    id: 8,
    name: 'Papad',
    category: 'Vadiyalu',
    image: '/images/papad.jpg',
    description: 'Crispy homemade papad.'
  },
  {
    id: 9,
    name: 'Mango Pickle',
    category: 'Pachadulu',
    image: '/images/mango-pickle.png',
    description: 'Traditional Andhra mango pickle.'
  },
  {
    id: 10,
    name: 'Lemon Pickle',
    category: 'Pachadulu',
    image: '/images/lemon-pickle.png',
    description: 'Homemade lemon pickle.'
  },
  {
    id: 11,
    name: 'Gongura Pickle',
    category: 'Pachadulu',
    image: '/images/gongura-pickle.png',
    description: 'Authentic Andhra gongura pickle.'
  },
  {
    id: 12,
    name: 'Tomato Pickle',
    category: 'Pachadulu',
    image: '/images/tomato-pickle.png',
    description: 'Homemade tomato pickle.'
  },
  {
    id: 13,
    name: 'Rava Laddu',
    category: 'Sweets',
    image: '/images/rava-laddu.jpg',
    description: 'Homemade traditional rava laddu.'
  },
  {
    id: 14,
    name: 'Bellam Gavvalu',
    category: 'Sweets',
    image: '/images/bellam-gavvalu.jpg',
    description: 'Traditional sweet bellam gavvalu.'
  },
  {
    id: 15,
    name: 'Sunnundalu',
    category: 'Sweets',
    image: '/images/sunnundalu.jpg',
    description: 'Traditional Andhra sunnundalu.'
  },
  {
    id: 16,
    name: 'Ariselu',
    category: 'Sweets',
    image: '/images/ariselu.jpg',
    description: 'Traditional homemade ariselu.'
  },
  {
    id: 17,
    name: 'Karam Podi',
    category: 'Powders',
    image: '/images/karam-podi.jpg',
    description: 'Homemade spicy karam podi.'
  },
  {
    id: 18,
    name: 'Idli Podi',
    category: 'Powders',
    image: '/images/idli-podi.jpg',
    description: 'Perfect idli podi for breakfast.'
  },
  {
    id: 19,
    name: 'Kandi Podi',
    category: 'Powders',
    image: '/images/kandi-podi.jpg',
    description: 'Traditional Andhra kandi podi.'
  },
  {
    id: 20,
    name: 'Curry Leaf Powder',
    category: 'Powders',
    image: '/images/curry-leaf-powder.jpg',
    description: 'Homemade curry leaf powder.'
  },
  {
    id: 21,
    name: 'Gavvalu',
    category: 'Snacks',
    image: '/images/gavvalu.jpg',
    description: 'Crunchy homemade gavvalu.'
  },
  {
    id: 22,
    name: 'Karapusa',
    category: 'Snacks',
    image: '/images/karapusa.jpg',
    description: 'Traditional Andhra karapusa.'
  }
]
const topPicks = products.filter(product =>
  [1, 8, 6, 22].includes(product.id)
)

function App() {
  const [cartOpen, setCartOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState([])
  const [mobileMenu, setMobileMenu] = useState(false)
  const [enquiryOpen, setEnquiryOpen] = useState(false)
  const [weights, setWeights] = useState({})

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory =
        selectedCategory === 'All' ||
        selectedCategory === 'Wedding Orders' ||
        product.category === selectedCategory

      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase())

      return matchesCategory && matchesSearch
    })
  }, [selectedCategory, search])

  function addToCart(product) {
    const weight = weights[product.id] || '250g'

    setCart(previous => {
      const existing = previous.find(
        item => item.id === product.id && item.weight === weight
      )

      if (existing) {
        return previous.map(item =>
          item.id === product.id && item.weight === weight
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...previous, { ...product, weight, quantity: 1 }]
    })
  }

  function sendWhatsApp(message) {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }

  function orderCart() {
    if (!cart.length) {
      alert('Your cart is empty!')
      return
    }

    const message = cart.map(item =>
      `${item.name} (${productTelugu[item.name] || ''}) - ${item.weight} x ${item.quantity}`
    ).join('\n')

    sendWhatsApp(
      `Hello Crunch by Mom! I would like to order:\n\n${message}\n\nPlease share the total price.`
    )
  }

  function askPrice(product, weight) {
    sendWhatsApp(
      `Hello! I would like to know the price of ${product.name} (${productTelugu[product.name] || ''}), ${weight}.`
    )
  }

  return (
    <div className="app">

      <div className="top-strip">
        <span>
          <Leaf size={14} />
          Homemade Andhra Favourites • ఇంటి ఆంధ్ర రుచులు
        </span>
      </div>

      <header className="header">
        <a href="#" className="brand">
          <img src="/images/logo.png" alt="Crunch by Mom logo" />
          <span>
            <strong>Crunch by Mom</strong>
            <small>Homemade with Love • ప్రేమతో తయారు చేసినవి</small>
          </span>
        </a>

        <nav className={mobileMenu ? 'nav open' : 'nav'}>
          {categories.map(category => (
            <button
              key={category}
              className={selectedCategory === category ? 'active' : ''}
              onClick={() => {
                setSelectedCategory(category)
                setMobileMenu(false)
              }}
            >
              <span>{category}</span>
              <small className="telugu-label">
                {categoryTelugu[category]}
              </small>
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Crunch by Mom Instagram"
            className="header-instagram"
          >
            ◎
          </a>

          <button onClick={() => setCartOpen(true)}>
            <ShoppingCart size={19} />
            Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})
          </button>

          <button
            className="menu-button"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            {mobileMenu ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">
            AUTHENTIC ANDHRA HOMEMADE FOOD
          </span>

          <h1>Traditional Taste,<br />Made with Love.</h1>

          <h2>సంప్రదాయ రుచి • అమ్మ చేతి ప్రేమ</h2>

          <p>
            Enjoy homemade vadiyalu, pickles, powders, sweets and snacks
            made with care by Crunch by Mom.
          </p>

          <p className="hero-telugu">
            అమ్మ చేతి రుచితో తయారైన వడియాలు, పచ్చళ్ళు, పొడులు,
            స్వీట్లు మరియు చిరుతిళ్లు.
          </p>

          <button onClick={() => setSelectedCategory('All')}>
            Explore Products <ArrowRight size={17} />
          </button>
        </div>

        <div className="hero-image">
          <img src="/images/home-hero.png" alt="Homemade Andhra food" />
        </div>
      </section>
      {/* MOM'S TOP PICKS */}
      <section className="top-picks-section">

        <div className="top-picks-heading">
          <span>OUR SPECIAL HOMEMADE FAVOURITES</span>
          <h2>Mom's Top Picks ❤️</h2>
          <h3>అమ్మ చేతి ప్రత్యేకమైన రుచులు</h3>
          <p>Discover our favourite traditional Andhra treats.</p>
        </div>

        <div className="top-picks-grid">
          {topPicks.map(product => (
            <article className="top-pick-card" key={product.id}>
              <div className="top-pick-image">
                <img src={product.image} alt={product.name} />
              </div>

              <div className="top-pick-info">
                <h3>{product.name}</h3>
                <p>{productTelugu[product.name]}</p>

                <button
                  onClick={() => {
                    setSearch('')
                    setSelectedCategory(product.category)
                    document.getElementById('products')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Explore Product <ArrowRight size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>

      </section>
      <main className="products-section">
        <div className="section-heading">
          <span>OUR HOMEMADE COLLECTION</span>
          <h2>Explore Our Products</h2>
          <h3>మా ఇంటి తయారీ ఉత్పత్తులు</h3>
          <p>Freshly prepared with traditional recipes.</p>
        </div>

        <div className="search-bar">
          <Search size={18} />
          <input
            value={search}
            onChange={event => setSearch(event.target.value)}
            placeholder="Search products / ఉత్పత్తులను వెతకండి"
          />
        </div>

        <div className="category-filters">
          {categories.filter(c => c !== 'Wedding Orders').map(category => (
            <button
              key={category}
              className={selectedCategory === category ? 'selected' : ''}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
              <small>{categoryTelugu[category]}</small>
            </button>
          ))}
        </div>

        <div className="product-grid">
          {filteredProducts.map(product => {
            const weight = weights[product.id] || '250g'

            return (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <img
                    src={product.image || '/images/placeholder.jpg'}
                    alt={product.name}
                    onError={event => {
                      event.currentTarget.src = '/images/placeholder.jpg'
                    }}
                  />
                </div>

                <div className="product-info">
                  <span className="product-category">
                    {product.category} • {categoryTelugu[product.category]}
                  </span>

                  <h3>{product.name}</h3>

                  <h4>
                    {productTelugu[product.name] || 'ఇంటి తయారీ ఉత్పత్తి'}
                  </h4>

                  <p>{product.description}</p>

                  <select
                    value={weight}
                    onChange={event =>
                      setWeights({
                        ...weights,
                        [product.id]: event.target.value
                      })
                    }
                  >
                    <option value="250g">250 grams</option>
                    <option value="500g">500 grams</option>
                    <option value="1kg">1 kg</option>
                  </select>

                  <div className="product-buttons">
                    <button onClick={() => addToCart(product)}>
                      <ShoppingCart size={16} /> Add to Cart
                    </button>

                    <button onClick={() => askPrice(product, weight)}>
                      Ask Price
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </main>

      <section className="wedding-section">
        <h2>Wedding & Bulk Orders</h2>
        <h3>పెళ్లిళ్లు మరియు శుభకార్యాల ఆర్డర్లు</h3>

        <p>
          Planning a wedding or family function? Contact us for bulk homemade
          orders.
        </p>

        <button onClick={() => setEnquiryOpen(true)}>
          Send Enquiry <MessageCircle size={17} />
        </button>
      </section>

      <footer className="footer">
        <h2>Crunch by Mom</h2>
        <p>Homemade snacks made with love ♡</p>

        <p className="footer-telugu">
          అమ్మ చేతి రుచులు • ప్రేమతో ఇంట్లో తయారు చేసినవి
        </p>

        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          ◎ Follow us on Instagram: @crunch_by_mom
        </a>

        <p>© 2026 Crunch by Mom. All rights reserved.</p>
      </footer>

      <a
        className="instagram-fab"
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        ◎ Instagram / ఇన్‌స్టాగ్రామ్
      </a>
      <a
  className="whatsapp-fab"
  href={`https://wa.me/${WHATSAPP_NUMBER}`}
  target="_blank"
  rel="noopener noreferrer"
>
  <MessageCircle size={20} />
  <span>Chat with us</span>
</a>

      {enquiryOpen && (
        <EnquiryModal
          onClose={() => setEnquiryOpen(false)}
          sendWhatsApp={sendWhatsApp}
        />
      )}

      {cartOpen && (
        <CartModal
          cart={cart}
          setCart={setCart}
          onClose={() => setCartOpen(false)}
          onOrder={orderCart}
        />
      )}
    </div>
  )
}

function CartModal({ cart, setCart, onClose, onOrder }) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <button className="close-button" onClick={onClose}>
          <X />
        </button>

        <h2>Your Shopping Cart</h2>
        <h3>మీ షాపింగ్ కార్ట్</h3>

        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          cart.map(item => (
            <div
              className="cart-item"
              key={`${item.id}-${item.weight}`}
            >
              <div>
                <strong>{item.name}</strong>
                <small>{productTelugu[item.name] || ''}</small>
                <p>{item.weight} × {item.quantity}</p>
              </div>

              <button
                onClick={() =>
                  setCart(cart.filter(
                    product =>
                      !(product.id === item.id && product.weight === item.weight)
                  ))
                }
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))
        )}

        <button
          className="primary-button"
          disabled={cart.length === 0}
          onClick={onOrder}
        >
          Order through WhatsApp
        </button>
      </div>
    </div>
  )
}

function EnquiryModal({ onClose, sendWhatsApp }) {
  const [customerName, setCustomerName] = useState('')
  const [phone, setPhone] = useState('')
  const [eventType, setEventType] = useState('Wedding')
  const [quantity, setQuantity] = useState('')
  const [details, setDetails] = useState('')

  function submit(event) {
    event.preventDefault()

    sendWhatsApp(
      `Hello Crunch by Mom!\nName: ${customerName}\nPhone: ${phone}\nEvent: ${eventType}\nQuantity: ${quantity}\nDetails: ${details}`
    )

    onClose()
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <button className="close-button" onClick={onClose}>
          <X />
        </button>

        <h2>Bulk & Wedding Enquiry</h2>
        <h3>శుభకార్యాల ఆర్డర్ వివరాలు</h3>

        <form onSubmit={submit}>
          <label>Your Name</label>
          <input
            value={customerName}
            onChange={event => setCustomerName(event.target.value)}
            required
          />

          <label>Phone Number</label>
          <input
            value={phone}
            onChange={event => setPhone(event.target.value)}
            required
          />

          <label>Event Type</label>
          <select
            value={eventType}
            onChange={event => setEventType(event.target.value)}
          >
            <option>Wedding</option>
            <option>Engagement</option>
            <option>Housewarming</option>
            <option>Family Function</option>
            <option>Other</option>
          </select>

          <label>Approximate Quantity</label>
          <input
            value={quantity}
            onChange={event => setQuantity(event.target.value)}
            placeholder="Example: 10 kg"
          />

          <label>Additional Details</label>
          <textarea
            value={details}
            onChange={event => setDetails(event.target.value)}
          />

          <button type="submit">
            Send Enquiry on WhatsApp
          </button>
        </form>
      </div>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
