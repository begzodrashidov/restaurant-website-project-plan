import { useState, useEffect, useMemo, useRef, createContext, useContext, ReactNode } from "react"
import { BrowserRouter, Routes, Route, Link, NavLink, useLocation } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"

// --- THEME / DESIGN TOKENS
// FLARE BURGER CO.
// primary: #E11E14  flare red
// primary dark: #b9150f
// accent: #FFC423  amber
// cream: #FFF7EC
// charcoal: #111118
// body font: Outfit, display: Anton

const BRAND = {
  red: "#E11E14",
  redDark: "#b9150f",
  amber: "#FFC423",
  cream: "#FFF7EC",
  charcoal: "#111118",
  sand: "#f2e9dc",
}

type MenuItemType = {
  id: string
  name: string
  price: number
  kcal: number
  desc: string
  tag?: string
  category: "smash" | "chicken" | "sides" | "shakes" | "combos"
  img: string
  popular?: boolean
}

const MENU_ITEMS: MenuItemType[] = [
  {
    id: "double-smash",
    name: "Double Smash",
    price: 11.9,
    kcal: 740,
    desc: "Two 4oz char patties, american cheese, flare sauce, onion jam, potato bun.",
    category: "smash",
    tag: "#1 Seller",
    popular: true,
    img: "https://images.pexels.com/photos/4628465/pexels-photo-4628465.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=760",
  },
  {
    id: "flare-classic",
    name: "Flare Classic",
    price: 9.9,
    kcal: 610,
    desc: "Single smash, double cheese, pickled onions, shredduce, house sauce.",
    category: "smash",
    popular: true,
    img: "https://images.pexels.com/photos/4628466/pexels-photo-4628466.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=760",
  },
  {
    id: "truffle-smash",
    name: "Truffle Smash",
    price: 14.8,
    kcal: 820,
    desc: "Double patty, swiss, truffle aioli, crispy shallots, arugula.",
    category: "smash",
    tag: "Chef’s pick",
    img: "https://images.pexels.com/photos/37098536/pexels-photo-37098536.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=760",
  },
  {
    id: "nashville-hot",
    name: "Nashville Hot Crunch",
    price: 12.4,
    kcal: 690,
    desc: "Buttermilk fried chicken, hot maple, slaw, pickles, brioche.",
    category: "chicken",
    popular: true,
    img: "https://images.pexels.com/photos/20003229/pexels-photo-20003229.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=760",
  },
  {
    id: "smoke-stack",
    name: "Smoke Stack",
    price: 13.6,
    kcal: 910,
    desc: "Double smash, bacon, smoked cheddar, bourbon bbq, crispy onion.",
    category: "smash",
    img: "https://images.pexels.com/photos/6088519/pexels-photo-6088519.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=760",
  },
  {
    id: "veg-smash",
    name: "Plant Smash",
    price: 12.9,
    kcal: 540,
    desc: "Pea-protein patty, vegan cheese, flare sauce, butter lettuce.",
    category: "smash",
    tag: "Vegan",
    img: "https://images.pexels.com/photos/5374420/pexels-photo-5374420.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=760",
  },
  {
    id: "crispy-fries",
    name: "Tallow Crispy Fries",
    price: 4.4,
    kcal: 380,
    desc: "Beef tallow fried, flare salt, malt vinegar aioli.",
    category: "sides",
    popular: true,
    img: "https://images.pexels.com/photos/5041473/pexels-photo-5041473.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=760",
  },
  {
    id: "chili-cheese",
    name: "Chili Cheese Loaded",
    price: 6.9,
    kcal: 610,
    desc: "Crispy fries, house chili, queso, scallion, pickle.",
    category: "sides",
    img: "https://images.pexels.com/photos/5951604/pexels-photo-5951604.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=760",
  },
  {
    id: "shake-vanilla",
    name: "Salted Vanilla Shake",
    price: 6.2,
    kcal: 520,
    desc: "Madagascar vanilla, sea salt, whipped top.",
    category: "shakes",
    img: "https://images.pexels.com/photos/15365134/pexels-photo-15365134.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=760",
  },
  {
    id: "combo-double",
    name: "Double Smash Combo",
    price: 16.9,
    kcal: 1250,
    desc: "Double Smash + Tallow Fries + Soft Drink. Today $14.90",
    category: "combos",
    tag: "Save $3.60",
    popular: true,
    img: "https://images.pexels.com/photos/5374419/pexels-photo-5374419.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=760",
  },
  {
    id: "crunch-box",
    name: "Nashville Box",
    price: 17.4,
    kcal: 1310,
    desc: "Hot Crunch sandwich, fries, slaw, ranch, drink.",
    category: "combos",
    img: "https://images.pexels.com/photos/10361459/pexels-photo-10361459.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=760",
  },
  {
    id: "family-fire",
    name: "Family Fire 4-Pack",
    price: 49.0,
    kcal: 3200,
    desc: "4 Flare Classics, large share fries, 4 dips.",
    category: "combos",
    tag: "Family value",
    img: "https://images.pexels.com/photos/36691286/pexels-photo-36691286.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=760",
  },
]

const BESTSELLERS = MENU_ITEMS.filter(m => m.popular)

const OFFERS = [
  {
    id: "flash-smash",
    title: "DOUBLE SMASH COMBO $14.90",
    sub: "Normally $16.90 — in-app & online only",
    endsLabel: "Ends tonight",
    code: "FLARE1490",
  },
  {
    id: "late-night",
    title: "LATE NIGHT 2-FOR-1 SHAKES",
    sub: "9pm – close, Wed–Sun • Show in app",
    endsLabel: "Weekly",
    code: "SHAKE2",
  },
  {
    id: "first-order",
    title: "FREE FRIES ON FIRST ORDER",
    sub: "$15+ online. New customers.",
    endsLabel: "Always on",
    code: "FIRSTFLARE",
  },
]

const STORES = [
  { id: 1, city: "Austin • S Lamar", addr: "1801 S Lamar Blvd", mins: 4, open: "10:30 – 1AM", lat: 30.25, lng: -97.76 },
  { id: 2, city: "Austin • Domain North", addr: "3220 Feathergrass Ct", mins: 7, open: "10:30 – 1AM", lat: 30.40, lng: -97.72 },
  { id: 3, city: "Dallas • Deep Ellum", addr: "2708 Main St", mins: 12, open: "11 – 12AM", lat: 32.78, lng: -96.78 },
  { id: 4, city: "Houston • Montrose", addr: "1515 Westheimer Rd", mins: 9, open: "10:30 – 2AM", lat: 29.74, lng: -95.39 },
  { id: 5, city: "Phoenix • Roosevelt Row", addr: "711 N 7th St", mins: 14, open: "11 – 12AM", lat: 33.46, lng: -112.07 },
  { id: 6, city: "Denver • RiNo", addr: "2810 Larimer St", mins: 6, open: "10:30 – 1AM", lat: 39.76, lng: -104.98 },
  { id: 7, city: "Atlanta • Ponce", addr: "675 Ponce De Leon Ave", mins: 11, open: "11 – 1AM", lat: 33.77, lng: -84.37 },
  { id: 8, city: "Brooklyn • Williamsburg", addr: "247 Bedford Ave", mins: 8, open: "10:30 – 2AM", lat: 40.72, lng: -73.96 },
]

type CartLine = { id: string; qty: number }
type CartCtxType = {
  lines: CartLine[]
  add: (id: string, qty?: number) => void
  setQty: (id: string, qty: number) => void
  remove: (id: string) => void
  clear: () => void
  count: number
  subtotal: number
  openCart: () => void
}
const CartCtx = createContext<CartCtxType | null>(null)
const useCart = () => {
  const ctx = useContext(CartCtx)
  if (!ctx) throw new Error("cart")
  return ctx
}

function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([])
  const [cartOpen, setCartOpen] = useState(false)

  const add = (id: string, qty = 1) => {
    setLines(prev => {
      const found = prev.find(l => l.id === id)
      if (found) return prev.map(l => l.id === id ? { ...l, qty: l.qty + qty } : l)
      return [...prev, { id, qty }]
    })
    setCartOpen(true)
    // micro toast
    window.dispatchEvent(new CustomEvent("flare-toast", { detail: id }))
  }
  const setQty = (id: string, qty: number) => {
    if (qty <= 0) return setLines(prev => prev.filter(l => l.id !== id))
    setLines(prev => prev.map(l => l.id === id ? { ...l, qty } : l))
  }
  const remove = (id: string) => setLines(prev => prev.filter(l => l.id !== id))
  const clear = () => setLines([])
  const count = lines.reduce((a, b) => a + b.qty, 0)
  const subtotal = useMemo(() => 
    lines.reduce((sum, l) => {
      const it = MENU_ITEMS.find(m => m.id === l.id)
      return sum + (it ? it.price * l.qty : 0)
    }, 0), [lines])

  return (
    <CartCtx.Provider value={{ lines, add, setQty, remove, clear, count, subtotal, openCart: () => setCartOpen(true) }}>
      {children}
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} lines={lines} setQty={setQty} remove={remove} subtotal={subtotal} clear={clear} />
    </CartCtx.Provider>
  )
}

// UI helpers
const formatUSD = (n: number) => `$${n.toFixed(2)}`

// --- COMPONENTS ---

function TopRibbon() {
  return (
    <div className="w-full bg-[#0f0f14] text-[#fff7ea] text-[12px] sm:text-[13px] tracking-wide" style={{ fontFamily: "Outfit, sans-serif" }}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-7 py-[9px] flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 sm:gap-5 overflow-x-auto whitespace-nowrap">
          <span className="font-[600] text-[#FFC423]">524 locations • open late</span>
          <span className="opacity-70 hidden sm:inline">4-min smash guarantee</span>
          <span className="opacity-70 hidden md:inline">Free delivery $28+</span>
        </div>
        <div className="hidden sm:flex items-center gap-4 text-[11.5px] opacity-85">
          <span>Franchise</span>
          <span className="opacity-35">•</span>
          <span>Careers</span>
          <span className="opacity-35">•</span>
          <span>Gift cards</span>
        </div>
      </div>
    </div>
  )
}

function Navbar() {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const cart = useCart()

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 8)
    window.addEventListener("scroll", h)
    return () => window.removeEventListener("scroll", h)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [location.pathname])

  const links = [
    { to: "/menu", label: "Menu" },
    { to: "/offers", label: "Deals" },
    { to: "/locations", label: "Locations" },
    { to: "/app", label: "App" },
  ]

  return (
    <>
      <header className={`sticky top-0 z-40 transition-all ${scrolled ? "shadow-[0_8px_30px_rgba(0,0,0,.07)] bg-white/95 backdrop-blur-md" : "bg-[#FFF7EC]"}`} style={{ fontFamily: "Outfit, sans-serif" }}>
        <div className="max-w-[1200px] mx-auto px-4 sm:px-7 h-[72px] sm:h-[82px] flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="h-11 w-11 sm:h-[46px] sm:w-[46px] rounded-[13px] flex items-center justify-center text-white font-[800] tracking-tight text-[20px]" style={{ background: BRAND.red, fontFamily: "Anton, sans-serif" }}>
              F.
            </div>
            <div className="leading-[1.05]">
              <div className="text-[22px] sm:text-[26px] tracking-[-0.01em]" style={{ fontFamily: "Anton, sans-serif", color: BRAND.charcoal }}>FLARE</div>
              <div className="text-[10px] tracking-[0.18em] font-[700] text-[#c6281a] -mt-[2px]">BURGER CO.</div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-10 text-[15.5px] font-[600] text-[#1b1b22]">
            {links.map(l => (
              <NavLink key={l.to} to={l.to}
                className={({isActive}) =>
                  `transition-colors relative py-2 ${isActive ? "text-[#E11E14]" : "hover:text-[#E11E14]"}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={cart.openCart}
              className="relative h-11 px-[15px] rounded-full border border-[#eadbca] bg-white text-[14px] font-[600] flex items-center gap-2 hover:border-[#d9c6b4] transition"
            >
              <span>Bag</span>
              <span className="min-w-[22px] h-[22px] px-1 rounded-full text-[11px] font-[800] text-white flex items-center justify-center" style={{ background: BRAND.charcoal }}>
                {cart.count}
              </span>
            </button>
            <Link
              to="/menu"
              className="hidden sm:inline-flex h-11 px-5 rounded-full font-[700] text-white items-center justify-center text-[15px] shadow-[0_8px_20px_rgba(225,30,20,.26)] hover:translate-y-[-1px] active:translate-y-[0px] transition"
              style={{ background: BRAND.red }}
            >
              Order Now
            </Link>
            <button
              onClick={()=>setMobileOpen(o=>!o)}
              className="lg:hidden h-11 w-11 rounded-full border border-[#eadbca] bg-white flex flex-col items-center justify-center gap-[5px]"
              aria-label="Menu"
            >
              <span className={`w-[18px] h-[2px] bg-[#1a1a1a] transition ${mobileOpen ? "rotate-45 translate-y-[3.5px]" : ""}`} />
              <span className={`w-[18px] h-[2px] bg-[#1a1a1a] transition ${mobileOpen ? "-rotate-45 -translate-y-[3.5px]" : ""}`} />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden border-t border-[#f0e0cd] bg-white overflow-hidden"
            >
              <div className="px-4 pb-5 pt-2 grid gap-1 text-[16px] font-[600]">
                {links.map(l=>(
                  <NavLink key={l.to} to={l.to}
                    className={({isActive})=>`px-3 py-[13px] rounded-xl ${isActive ? "bg-[#fff1e3] text-[#E11E14]" : "text-[#23232b] hover:bg-[#fdf4e8]"}`}
                  >{l.label}</NavLink>
                ))}
                <Link to="/menu" className="mt-2 px-3 py-[14px] rounded-xl text-white text-center font-[700]" style={{ background: BRAND.red }}>Start Order →</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}

function Footer() {
  return (
    <footer className="bg-[#0f0f14] text-[#e9e4dc] mt-16" style={{ fontFamily: "Outfit, sans-serif" }}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-7 py-14 sm:py-18">
        <div className="grid md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10 text-[14.5px]">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-xl flex items-center justify-center text-white font-[800]" style={{ background: BRAND.red, fontFamily:"Anton, sans-serif" }}>F.</div>
              <div style={{ fontFamily: "Anton, sans-serif" }} className="text-[22px] tracking-tight">FLARE</div>
            </div>
            <p className="text-[#bdb6aa] leading-relaxed max-w-[300px]">Char-grilled smash patties, tallow fries, late night milkshakes. 524 kitchens. 4-minute smash guarantee.</p>
            <div className="mt-5 flex gap-3 text-[11px] font-[700] tracking-wide">
              <span className="px-3 py-1.5 rounded-full bg-[#1c1c24] text-[#ffe7a4]">APP EXCLUSIVE DEALS</span>
              <span className="px-3 py-1.5 rounded-full bg-[#1c1c24] text-[#ffe7a4]">OPEN TILL 2AM</span>
            </div>
          </div>
          <div>
            <div className="text-[11px] tracking-widest text-[#9c9182] mb-3">ORDER</div>
            <ul className="space-y-2 text-[#dcd5c8]">
              <li><Link to="/menu" className="hover:text-white">Full Menu</Link></li>
              <li><Link to="/offers" className="hover:text-white">Today’s Deals</Link></li>
              <li><Link to="/app" className="hover:text-white">Get the App</Link></li>
              <li><Link to="/locations" className="hover:text-white">Find a Flare</Link></li>
            </ul>
          </div>
          <div>
            <div className="text-[11px] tracking-widest text-[#9c9182] mb-3">COMPANY</div>
            <ul className="space-y-2 text-[#dcd5c8]">
              <li>Careers</li>
              <li>Franchise</li>
              <li>Press</li>
              <li>Nutrition</li>
            </ul>
          </div>
          <div>
            <div className="text-[11px] tracking-widest text-[#9c9182] mb-3">GET FLARE</div>
            <p className="text-[#c7beb0] leading-relaxed mb-3 text-[13.5px]">Drop your email. First order: free fries + shake upgrade.</p>
            <form onSubmit={e=>{e.preventDefault(); alert("Welcome to Flare! Check email for FREE FRIES code.")}} className="flex">
              <input required type="email" placeholder="you@email"
                className="flex-1 bg-[#18181f] border border-[#2a2a32] rounded-l-xl px-3 py-[11px] text-[14px] outline-none focus:border-[#FFC423]" />
              <button className="px-4 rounded-r-xl font-[700] text-[#18140a] text-[13px]" style={{ background: BRAND.amber }}>Join</button>
            </form>
          </div>
        </div>
        <div className="border-t border-[#24242d] mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12.5px] text-[#9d9486]">
          <div>© 2026 Flare Burger Co. • Made hungry in Austin, TX</div>
          <div className="flex gap-5">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Accessibility</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

function Countdown() {
  const [now, setNow] = useState(Date.now())
  useEffect(()=>{
    const t = setInterval(()=>setNow(Date.now()),1000)
    return ()=>clearInterval(t)
  },[])
  // target is tonight 23:59 local
  const end = useMemo(()=>{
    const d = new Date()
    d.setHours(23,59,0,0)
    return d.getTime()
  }, [])
  const diff = Math.max(0, end - now)
  const h = Math.floor(diff/3600000)
  const m = Math.floor((diff%3600000)/60000)
  const s = Math.floor((diff%60000)/1000)
  const pad = (n:number)=> String(n).padStart(2,"0")
  return (
    <div className="flex items-center gap-2 font-mono text-[15px] sm:text-[18px] font-[700]">
      <TimeBox v={pad(h)} l="H" />
      <span className="text-[#ffdb88] opacity-80">:</span>
      <TimeBox v={pad(m)} l="M" />
      <span className="text-[#ffdb88] opacity-80">:</span>
      <TimeBox v={pad(s)} l="S" />
    </div>
  )
}

function TimeBox({ v, l }: { v: string, l: string }) {
  return (
    <div className="bg-[#1f1410]/85 border border-[#ffb6472c] rounded-[10px] px-[11px] py-[7px] min-w-[56px] text-center">
      <div className="text-white tracking-wider">{v}</div>
      <div className="text-[9.5px] tracking-widest text-[#ffc86d] -mt-[2px]">{l}</div>
    </div>
  )
}

function MenuCard({ item, compact=false }: { item: MenuItemType, compact?: boolean }) {
  const cart = useCart()
  return (
    <motion.div
      whileHover={{ y: -3 }}
      className={`group bg-white rounded-[26px] border border-[#efe1cf] shadow-[0_8px_30px_rgba(43,19,5,.045)] overflow-hidden flex flex-col ${compact ? "" : ""}`}
      style={{ fontFamily: "Outfit, sans-serif" }}
    >
      <div className="relative">
        <img src={item.img} alt={item.name} loading="lazy" className="w-full h-[210px] sm:h-[232px] object-cover" />
        {item.tag && (
          <div className="absolute top-3 left-3 px-3 py-[6px] rounded-full text-[11.5px] font-[750] bg-[#fff7e3] text-[#a64a00] border border-[#ffd684] shadow-sm">
            {item.tag}
          </div>
        )}
        <div className="absolute right-3 bottom-3 text-[11px] font-[600] px-2.5 py-1 rounded-full bg-black/63 text-white backdrop-blur">{item.kcal} kcal</div>
      </div>
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-3">
          <div style={{ fontFamily: "Anton, sans-serif" }} className="text-[23px] leading-[1.05] text-[#18151a] tracking-[0.1px]">{item.name.toUpperCase()}</div>
          <div className="text-[19px] font-[800] text-[#191919] whitespace-nowrap">{formatUSD(item.price)}</div>
        </div>
        <p className="text-[13.7px] text-[#605955] mt-1.5 leading-relaxed flex-1">{item.desc}</p>
        <div className="mt-4 flex items-center gap-2">
          <button
            onClick={()=>cart.add(item.id)}
            className="flex-1 rounded-[14px] py-[13px] font-[730] text-[15px] text-white hover:brightness-[.97] active:scale-[.995] transition"
            style={{ background: BRAND.red }}
          >
            Add • {formatUSD(item.price)}
          </button>
          <button
            onClick={()=>cart.add(item.id)}
            className="px-3 py-[13px] rounded-[14px] border border-[#ead8c4] text-[13px] font-[600] text-[#4a3a2a] hover:bg-[#fff6ea]"
            aria-label="Customize"
          >
            ✦
          </button>
        </div>
      </div>
    </motion.div>
  )
}

// --- PAGES ---

function HomePage() {
  const cart = useCart()

  return (
    <main style={{ fontFamily: "Outfit, sans-serif" }} className="bg-[#FFF7EC] text-[#15151b]">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-7 pt-10 sm:pt-16 pb-12 sm:pb-20 grid lg:grid-cols-[1.08fr_0.92fr] gap-10 lg:gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white border border-[#f2d7b1] rounded-full px-3 py-[7px] text-[12px] font-[650] text-[#b63c10] shadow-sm">
              <span className="w-[7px] h-[7px] rounded-full" style={{ background: BRAND.red }} />
              OPEN LATE • 524 KITCHENS • 4-MIN SMASH
            </div>
            <h1 className="mt-5 text-[54px] sm:text-[78px] md:text-[86px] leading-[0.86] tracking-[-0.016em]" style={{ fontFamily: "Anton, sans-serif" }}>
              CHAR.<br/>SMASH.<br/><span style={{ color: BRAND.red }}>REPEAT.</span>
            </h1>
            <p className="mt-4 text-[17px] sm:text-[19px] text-[#3f3730] max-w-[520px] leading-relaxed">
              Two 4oz patties, lacy edges, American melted in. Flare Burger Co. is smash done obsessively right, open till 2am.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                to="/menu"
                className="px-7 h-[54px] rounded-full text-white font-[760] text-[16.5px] flex items-center justify-center shadow-[0_16px_38px_rgba(225,30,20,.30)] transition hover:translate-y-[-1px]"
                style={{ background: `linear-gradient(180deg, #f1281d 0%, ${BRAND.red} 100%)` }}
              >
                Order Now →
              </Link>
              <button
                onClick={()=>cart.add("combo-double")}
                className="px-6 h-[54px] rounded-full border border-[#e2c9a7] bg-white font-[700] text-[15.5px] text-[#222] hover:bg-[#fff3e1]"
              >
                Claim $14.90 Combo
              </button>
            </div>

            <div className="mt-6 flex items-center gap-5 text-[13.3px] text-[#72665a] flex-wrap">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(n=>(
                  <div key={n} className="w-8 h-8 rounded-full border-2 border-[#FFF7EC]" style={{ background: `hsl(${32+n*16} 66% ${75 - n*3}%)` }} />
                ))}
              </div>
              <div>
                <b className="text-[#17171b]">4.8 / 5</b> • 38,140 reviews
              </div>
              <div className="hidden sm:block h-4 w-px bg-[#e2c9ac]" />
              <div className="hidden sm:block">Delivery in 18–26 min</div>
            </div>
          </div>

          {/* Hero image */}
          <div className="relative">
            <div className="absolute -top-7 -right-6 bg-[#FFC423] text-[#1a0f08] rounded-[20px] px-4 py-3 text-[13px] font-[800] shadow rotate-[4deg] z-20 hidden sm:block">
              DOUBLE SMASH<br/>COMBO $14.90
            </div>
            <div className="relative rounded-[36px] overflow-hidden border-[8px] border-white shadow-[0_30px_90px_rgba(78,24,4,.19)]">
              <img src="https://images.pexels.com/photos/4628465/pexels-photo-4628465.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Flare burger" className="w-full h-[440px] sm:h-[520px] object-cover" />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/62 to-transparent p-5 text-white">
                <div className="text-[11px] tracking-widest opacity-90">TODAY’S FLASH DEAL</div>
                <div className="text-[20px] font-[750]">Double Smash Combo — Save $3.60</div>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-4 bg-white rounded-[18px] shadow-xl px-4 py-3 border border-[#f3debf] hidden md:block">
              <div className="text-[11px] text-[#9a7c5d] font-[600]">Avg cook time</div>
              <div className="text-[28px] font-[800] leading-tight text-[#1c1c1c]">3:47</div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-y border-[#f0d9b5] bg-[#fffcf6]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-7 py-4 flex flex-wrap items-center justify-between gap-4 text-[13.2px] text-[#5f5143] font-[600]">
          <div className="flex items-center gap-6 flex-wrap">
            <span className="text-[#1b1b1b] font-[780]">TRUSTED AT 524 LOCATIONS</span>
            <span>★ 4.8 average</span>
            <span>38k+ reviews</span>
            <span>9-min pickup</span>
          </div>
          <div className="flex items-center gap-5 text-[12px] tracking-wide opacity-80">
            <span className="font-[800]">DOORDASH</span>
            <span>•</span>
            <span className="font-[800]">UBER EATS</span>
            <span>•</span>
            <span className="font-[800]">GRUBHUB</span>
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-7 py-14 sm:py-20">
        <div className="flex items-end justify-between gap-4 mb-7">
          <div>
            <div className="text-[12px] tracking-widest text-[#c53a14] font-[760]">FASTEST TO YOUR DOOR</div>
            <h2 style={{ fontFamily: "Anton, sans-serif" }} className="text-[38px] sm:text-[52px] leading-[0.95] tracking-[-0.011em] text-[#19181f]">BESTSELLERS</h2>
          </div>
          <Link to="/menu" className="hidden sm:inline text-[14px] font-[700] text-[#b91e12] underline underline-offset-4">See full menu →</Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
          {BESTSELLERS.slice(0,6).map(item => <MenuCard key={item.id} item={item} />)}
        </div>

        <div className="sm:hidden mt-5">
          <Link to="/menu" className="w-full block text-center py-3 rounded-full border border-[#e5cfaa] font-[700] bg-white">View full menu</Link>
        </div>
      </section>

      {/* Deal countdown */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-7 pb-8">
        <div className="rounded-[30px] overflow-hidden relative bg-[#17110f] text-white" style={{ fontFamily: "Outfit, sans-serif" }}>
          <div className="absolute inset-0 opacity-[0.15]" style={{ backgroundImage: "radial-gradient(800px 320px at 20% -10%, #ff7a23 0%, transparent 60%), radial-gradient(700px 320px at 84% 120%, #E11E14 0%, transparent 60%)" }} />
          <div className="relative grid lg:grid-cols-[1.13fr_.87fr] items-center">
            <div className="px-6 sm:px-11 py-11 sm:py-14">
              <div className="inline-flex items-center gap-2 bg-[#ffca3a1a] text-[#ffcd56] border border-[#ffca3a33] px-3 py-1.5 rounded-full text-[11.5px] font-[750] tracking-wider">LIMITED • ONLINE ONLY</div>
              <h3 style={{ fontFamily: "Anton, sans-serif" }} className="mt-3 text-[42px] sm:text-[56px] leading-[0.9] tracking-[-0.012em]">
                DOUBLE SMASH<br/>COMBO $14.90
              </h3>
              <p className="mt-3 text-[#dfcfb9] text-[15.5px] max-w-[450px]">Double patty + tallow fries + drink. Normally $16.90. Auto-applied at checkout tonight.</p>

              <div className="mt-6 flex flex-wrap items-center gap-5">
                <Countdown />
                <div className="text-[12.5px] text-[#ffdc9a] font-[600]">Ends tonight 11:59pm • code: FLARE1490</div>
              </div>

              <div className="mt-7 flex gap-3">
                <button
                  onClick={()=>cart.add("combo-double")}
                  className="px-6 py-[14px] rounded-full font-[750] text-[#18100c] shadow"
                  style={{ background: BRAND.amber }}
                >
                  Claim Deal — Add to Bag
                </button>
                <Link to="/offers" className="px-5 py-[14px] rounded-full border border-[#ffffff2d] text-[14px] font-[650] text-[#ffe8b8] hover:bg-white/5">All deals</Link>
              </div>
            </div>
            <div className="px-6 sm:px-8 pb-9 lg:py-10">
              <div className="rounded-[22px] overflow-hidden border border-[#ffffff19]">
                <img src="https://images.pexels.com/photos/5374419/pexels-photo-5374419.jpeg?auto=compress&cs=tinysrgb&w=900" className="w-full h-[310px] object-cover" alt="" />
              </div>
              <div className="mt-3 text-[12.5px] text-[#d4c3ab]">1,842 claimed today • avg delivery 22m</div>
            </div>
          </div>
        </div>
      </section>

      {/* App push */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-7 py-14 sm:py-20 grid lg:grid-cols-[1.05fr_.95fr] gap-10 items-center">
        <div>
          <div className="text-[12px] tracking-widest text-[#c63a17] font-[760]">FLARE APP • LOYALTY</div>
          <h3 style={{ fontFamily: "Anton, sans-serif" }} className="text-[38px] sm:text-[52px] leading-[0.92] tracking-[-0.01em] mt-2 text-[#18171c]">
            ORDER FASTER.<br/>EARN FLAME POINTS.
          </h3>
          <ul className="mt-5 space-y-[11px] text-[15.5px] text-[#423831]">
            <li>• 1 point per $1 — free smash at 90 pts</li>
            <li>• App-only flash: $14.90 combo daily 3–5pm</li>
            <li>• Skip the line — curbside pickup timer</li>
            <li>• Birthday smash + shake, on us</li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/app" className="px-5 py-[13px] rounded-full bg-[#18181c] text-white font-[700] text-[14.5px]">Get the App</Link>
            <a href="#" className="px-5 py-[13px] rounded-full border border-[#dfc7a5] font-[650] text-[14px] bg-white">iOS • Android</a>
          </div>
        </div>
        <div className="bg-white rounded-[34px] border border-[#f0dcc1] shadow-[0_18px_60px_rgba(87,41,2,.09)] p-6 sm:p-9 flex items-center gap-7">
          {/* fake phone */}
          <div className="w-[200px] h-[376px] rounded-[38px] border-[10px] border-[#11131a] bg-[#FFF7EC] relative shadow-2xl flex-shrink-0 overflow-hidden">
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[72px] h-[20px] bg-[#11131a] rounded-full" />
            <div className="p-5 pt-10">
              <div className="text-[11px] text-[#a55a1d] font-[750] tracking-wider">FLARE</div>
              <div style={{ fontFamily:"Anton, sans-serif" }} className="text-[26px] leading-[0.95] mt-1">DOUBLE<br/>SMASH</div>
              <div className="mt-3 bg-white rounded-2xl p-3 border border-[#f0d8ba]">
                <div className="text-[11px] text-[#8d735c]">Order ready in</div>
                <div className="text-[27px] font-[800]">4:12</div>
                <div className="mt-2 h-[7px] bg-[#ffe9c8] rounded-full">
                  <div className="h-full w-[68%] rounded-full" style={{ background: BRAND.red }} />
                </div>
              </div>
              <div className="mt-4 text-[12px] text-[#6a5a49]">Flame points: <b className="text-[#18181c]">242 • Free smash soon</b></div>
              <button className="mt-4 w-full py-[11px] rounded-xl text-white font-[750] text-[13.5px]" style={{ background: BRAND.red }}>Re-Order 1-Tap</button>
            </div>
          </div>
          <div className="flex-1">
            <div className="text-[12px] font-[700] text-[#8c6b48]">SCAN TO INSTALL</div>
            <div className="mt-3 w-[148px] h-[148px] bg-white rounded-[16px] border border-[#ead1b2] flex items-center justify-center">
              {/* QR fake */}
              <svg viewBox="0 0 100 100" className="w-[116px] h-[116px]">
                <rect width="100" height="100" fill="white"/>
                {Array.from({length: 25}).map((_,i)=>{
                  const x = (i%5)*19+6
                  const y = Math.floor(i/5)*19+6
                  const on = [0,1,4,6,7,9,11,13,14,16,18,22,24].includes(i)
                  return on ? <rect key={i} x={x} y={y} width="12" height="12" fill="#17171b"/> : null
                })}
                <rect x="4" y="4" width="26" height="26" fill="none" stroke="#17171b" strokeWidth="4"/>
                <rect x="70" y="4" width="26" height="26" fill="none" stroke="#17171b" strokeWidth="4"/>
                <rect x="4" y="70" width="26" height="26" fill="none" stroke="#17171b" strokeWidth="4"/>
              </svg>
            </div>
            <div className="mt-3 text-[12.5px] text-[#5a4a38]">flare.app/install<br/>4.9★ • 210k downloads</div>
          </div>
        </div>
      </section>

      {/* Locations / delivery address */}
      <section id="locations-inline" className="bg-[#fffcf6] border-t border-b border-[#f0d9b5]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-7 py-14 sm:py-[72px] grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <div className="text-[12px] tracking-widest text-[#c53a14] font-[760]">FIND YOUR FLARE</div>
            <h3 style={{ fontFamily: "Anton, sans-serif" }} className="text-[36px] sm:text-[50px] leading-[0.93] mt-2">18–26 MIN DELIVERY.<br/>OPEN TILL 2AM.</h3>
            <p className="mt-3 text-[#51453b] text-[15.8px]">524 kitchens nationwide. Enter your address to see exact ETA and pickup wait.</p>

            <div className="mt-6 bg-white rounded-[18px] border border-[#edd0ab] p-[6px] flex shadow-sm">
              <input id="home-addr" placeholder="Enter delivery address or zip…" className="flex-1 px-4 py-[13px] bg-transparent outline-none text-[15px]" />
              <button
                onClick={()=>{
                  const el = document.getElementById("home-addr") as HTMLInputElement
                  if(el && !el.value) el.value = "1801 S Lamar Blvd, Austin"
                  alert("Found 3 Flare locations near you. Fastest: 9 min pickup • 22 min delivery")
                }}
                className="px-5 py-[13px] rounded-[14px] text-white text-[14.5px] font-[720]"
                style={{ background: BRAND.charcoal }}
              >
                Check
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-3 text-[12.7px]">
              <button onClick={()=>{
                if(navigator.geolocation){
                  navigator.geolocation.getCurrentPosition(()=> alert("Nearest Flare: 0.8 mi • Open now • 4 min wait"), ()=> alert("Nearest Flare: Austin S Lamar — 9 min"))
                } else {
                  alert("Nearest Flare: Austin S Lamar — 9 min")
                }
              }} className="text-[#b31a10] font-[700] underline underline-offset-4">Use my location</button>
              <span className="opacity-45">•</span>
              <Link to="/locations" className="text-[#4b3f35] underline underline-offset-4">See all 524</Link>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                {k: "524", l:"locations"},
                {k: "4m", l:"avg cook"},
                {k: "2AM", l:"open late"},
              ].map(b=>(
                <div key={b.k} className="bg-white border border-[#edd6b5] rounded-2xl py-4">
                  <div style={{ fontFamily:"Anton, sans-serif" }} className="text-[30px] leading-none text-[#1a1718]">{b.k}</div>
                  <div className="text-[11.5px] text-[#7a6756] font-[600]">{b.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#131319] rounded-[30px] p-4 sm:p-6 text-white min-h-[380px] relative overflow-hidden">
            <div className="text-[12px] tracking-wider text-[#ffcc6b] font-[700]">LIVE KITCHEN MAP</div>
            <div className="mt-3 rounded-[20px] overflow-hidden border border-[#2b2b35] relative bg-[#191a22]">
              {/* faux map */}
              <div className="h-[300px] relative" style={{
                backgroundImage: `linear-gradient(#21222b 1px, transparent 1px), linear-gradient(90deg,#21222b 1px, transparent 1px)`,
                backgroundSize: "34px 34px"
              }}>
                {/* roads */}
                <div className="absolute top-[42%] left-0 right-0 h-[5px] bg-[#393949]"/>
                <div className="absolute left-[54%] top-0 bottom-0 w-[5px] bg-[#393949]"/>
                {/* pins */}
                {[
                  {x:"32%",y:"38%",t:"S Lamar • 4m"},
                  {x:"61%",y:"28%",t:"Domain • 7m"},
                  {x:"47%",y:"62%",t:"E Riverside • 9m"},
                ].map(p=>(
                  <div key={p.t} style={{ left:p.x, top:p.y }} className="absolute -translate-x-1/2 -translate-y-1/2">
                    <div className="w-[15px] h-[15px] rounded-full" style={{ background: BRAND.red, boxShadow: "0 0 0 7px #e11e142c" }} />
                    <div className="mt-1.5 whitespace-nowrap text-[11px] bg-white text-[#18181b] font-[700] px-2 py-1 rounded-md shadow">
                      {p.t}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-3 text-[12.5px] text-[#c8bca9]">Tap a pin for live wait time • Curbside and drive-thru at all 524.</div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-7 py-16 sm:py-[84px]">
        <div className="grid lg:grid-cols-[.9fr_1.1fr] gap-10 items-start">
          <div>
            <div className="text-[12px] tracking-widest text-[#c53a14] font-[760]">SOCIAL PROOF</div>
            <h3 style={{ fontFamily: "Anton, sans-serif" }} className="text-[40px] sm:text-[52px] leading-[0.93] mt-2 text-[#19171a]">PEOPLE ACTUALLY<br/>WAIT IN LINE.</h3>
            <div className="mt-5 text-[15.5px] text-[#4d4137]">4.8 out of 5 — 38,140 verified orders last quarter.</div>
            <div className="mt-4 flex gap-2 text-[22px] text-[#ffb02a]">★★★★★</div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {q:"Edges are properly lacy. Bun holds. Flare sauce is dangerously good.", n:"Mara • Austin", d:"Double Smash, 47 orders"},
              {q:"Nashville Hot Crunch actually burns. In the best way. Fries elite.", n:"Darnell • ATL", d:"Hot Crunch Box"},
              {q:"App re-order button is my personality now. 3:47 cook is real.", n:"Priya • Denver", d:"Truffle Smash"},
              {q:"2am milkshake run and it was still perfect. Loyalty points stacking.", n:"Luis • Brooklyn", d:"Salted Vanilla"},
            ].map(t=>(
              <div key={t.n} className="bg-white border border-[#f0dcc2] rounded-[22px] p-[18px] shadow-[0_10px_30px_rgba(72,30,0,.05)]">
                <div className="text-[#ffaa20] text-[15px]">★★★★★</div>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#3a3027]">“{t.q}”</p>
                <div className="mt-3 text-[12.6px] font-[700] text-[#241f19]">{t.n}</div>
                <div className="text-[11.7px] text-[#8a7660]">{t.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final convert bar */}
      <section className="px-4 sm:px-7 pb-16">
        <div className="max-w-[1200px] mx-auto bg-gradient-to-br from-[#f72a1f] to-[#cf1410] text-white rounded-[34px] px-6 sm:px-12 py-11 sm:py-[58px] text-center relative overflow-hidden">
          <div className="absolute -top-28 -right-20 w-[340px] h-[340px] rounded-full bg-white/7 blur-[2px]" />
          <h4 style={{ fontFamily: "Anton, sans-serif" }} className="text-[40px] sm:text-[58px] leading-[0.9] tracking-[-0.011em]">HUNGRY YET?</h4>
          <p className="mt-3 text-[#ffe2da] text-[16.5px]">18–26 min delivery. Order in 2 taps.</p>
          <div className="mt-6 flex justify-center gap-3 flex-wrap">
            <Link to="/menu" className="px-7 py-[15px] rounded-full bg-white text-[#c4160d] font-[810] text-[16px] shadow">Start Order →</Link>
            <Link to="/app" className="px-5 py-[15px] rounded-full border border-[#ffffff42] text-white font-[650] text-[15px]">Download App + Free Fries</Link>
          </div>
          <div className="mt-4 text-[12.5px] text-[#ffd2c8]">No account needed. Apple Pay / Google Pay accepted.</div>
        </div>
      </section>
    </main>
  )
}

function MenuPage() {
  const [cat, setCat] = useState<MenuItemType["category"] | "all">("all")
  const items = cat === "all" ? MENU_ITEMS : MENU_ITEMS.filter(i=>i.category===cat)
  const cats: {k:MenuItemType["category"]|"all", label:string}[] = [
    {k:"all", label:"All"},
    {k:"combos", label:"Combos"},
    {k:"smash", label:"Smash Burgers"},
    {k:"chicken", label:"Chicken"},
    {k:"sides", label:"Sides"},
    {k:"shakes", label:"Shakes"},
  ]
  return (
    <div className="bg-[#FFF7EC]" style={{ fontFamily: "Outfit, sans-serif" }}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-7 py-10 sm:py-14">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <div className="text-[12px] tracking-widest text-[#c63d18] font-[760]">MENU • UPDATED DAILY</div>
            <h1 style={{ fontFamily: "Anton, sans-serif" }} className="text-[48px] sm:text-[64px] leading-[0.9] tracking-[-0.014em] text-[#18161c]">SMASH MENU</h1>
            <p className="mt-2 text-[#4d4036] text-[15.8px] max-w-[560px]">Every patty 4oz, 30 day dry-aged blend, smashed on a 410° flat top. Tallow fries standard.</p>
          </div>
          <div className="text-[13.2px] text-[#6f5c49]">
            <b>4-min cook guarantee</b> • Gluten-free bun +$1 • 524 kitchens
          </div>
        </div>

        <div className="mt-7 flex gap-2 flex-wrap">
          {cats.map(c=>(
            <button key={c.k}
              onClick={()=>setCat(c.k)}
              className={`px-4 py-[10px] rounded-full text-[13.8px] font-[690] border transition ${cat===c.k ? "bg-[#18181c] text-white border-[#18181c]" : "bg-white border-[#ecd1aa] text-[#3a2b1e] hover:bg-[#fff3e1]"}`}
            >{c.label}</button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {items.map(it=> <MenuCard key={it.id} item={it} />)}
        </div>

        <div className="mt-12 bg-white border border-[#f0d8b8] rounded-[28px] px-6 sm:px-9 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div style={{ fontFamily:"Anton, sans-serif" }} className="text-[28px]">BUILD YOUR OWN</div>
            <div className="text-[14.5px] text-[#5d4b38]">Extra patty +$3.50 • bacon +$2 • gluten-free bun +$1 • extra sauce free</div>
          </div>
          <Link to="/offers" className="px-5 py-3 rounded-full font-[720] text-white" style={{ background: BRAND.red }}>See today’s combos →</Link>
        </div>
      </div>
    </div>
  )
}

function OffersPage() {
  const cart = useCart()
  return (
    <div className="bg-[#FFF7EC] min-h-[70vh]" style={{ fontFamily:"Outfit, sans-serif" }}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-7 py-10 sm:py-14">
        <h1 style={{ fontFamily: "Anton, sans-serif" }} className="text-[48px] sm:text-[64px] leading-[0.9] text-[#18161c]">DEALS THAT HIT</h1>
        <p className="text-[#4b3b2e] mt-2 text-[16px]">One primary offer per screen — no competing nonsense. Prices always visible.</p>

        <div className="grid lg:grid-cols-3 gap-6 mt-9">
          {OFFERS.map(o=>(
            <div key={o.id} className="bg-[#151217] text-white rounded-[30px] p-7 relative overflow-hidden">
              <div className="absolute -right-20 -top-20 w-[210px] h-[210px] bg-[#E11E14]/17 rounded-full blur-[2px]" />
              <div className="text-[11px] tracking-widest text-[#ffcb5a] font-[760]">{o.endsLabel.toUpperCase()}</div>
              <div style={{ fontFamily:"Anton, sans-serif" }} className="text-[30px] leading-[0.96] mt-3">{o.title}</div>
              <div className="text-[#d9c9b3] mt-2 text-[14.4px]">{o.sub}</div>
              <div className="mt-5 text-[12px] text-[#ffd48a]">CODE • <b className="tracking-wider">{o.code}</b></div>
              <button
                onClick={()=>cart.add("combo-double")}
                className="mt-5 w-full py-[13px] rounded-[14px] font-[750] text-[#1a1109]"
                style={{ background: BRAND.amber }}
              >Claim — Add Combo $14.90</button>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-white border border-[#f0dbb7] rounded-[26px] p-6 sm:p-9">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <div style={{ fontFamily:"Anton, sans-serif" }} className="text-[32px] leading-tight">LATE NIGHT 2-FOR-1 SHAKES</div>
              <div className="text-[15px] text-[#514538] mt-1">9pm – close • App only • Wed–Sun. Countdown active now.</div>
            </div>
            <Countdown />
          </div>
        </div>

        <div className="mt-8 text-[13px] text-[#6d5842]">
          All offers verified. No fake countdowns. Real inventory limits. Free fries = new emails only, $15 minimum. • <Link to="/menu" className="underline text-[#b71a10] font-[600]">Order now</Link>
        </div>
      </div>
    </div>
  )
}

function LocationsPage() {
  const [query, setQuery] = useState("")
  const filtered = STORES.filter(s => !query || (s.city + s.addr).toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="bg-[#FFF7EC] min-h-[70vh]" style={{ fontFamily:"Outfit, sans-serif" }}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-7 py-10 sm:py-14">
        <h1 style={{ fontFamily: "Anton, sans-serif" }} className="text-[48px] sm:text-[64px] leading-[0.9] text-[#19171c]">FIND A FLARE</h1>
        <p className="text-[#4c3d31] mt-2">524 kitchens • open late • curbside, drive-thru, delivery</p>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <input
            value={query}
            onChange={e=>setQuery(e.target.value)}
            placeholder="City, zip, or address…"
            className="flex-1 max-w-[550px] px-5 py-[14px] rounded-[16px] border border-[#e3c8a3] bg-white outline-none text-[15.5px] focus:border-[#E11E14]"
          />
          <button
            onClick={()=>{
              if(navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                  ()=>{ setQuery("Austin"); alert("Using your location • 3 Flare within 2.4 mi") },
                  ()=> alert("Location blocked — showing all")
                )
              }
            }}
            className="px-5 py-[14px] rounded-[16px] bg-[#1a1a21] text-white font-[650] text-[14.5px]"
          >Use my location</button>
        </div>

        <div className="grid lg:grid-cols-[1.08fr_.92fr] gap-7 mt-8">
          <div className="grid gap-3">
            {filtered.map(s=>(
              <div key={s.id} className="bg-white rounded-[20px] border border-[#ecd3af] p-5 flex items-center justify-between gap-4">
                <div>
                  <div className="font-[750] text-[17px] text-[#18181d]">{s.city}</div>
                  <div className="text-[13.8px] text-[#5e4b38]">{s.addr} • {s.open}</div>
                  <div className="text-[12.5px] text-[#8a7460] mt-1">Pickup {s.mins} min • Delivery 18–24 min</div>
                </div>
                <div className="flex flex-col gap-2 min-w-[130px]">
                  <Link to="/menu" className="text-center py-[10px] px-4 rounded-[12px] text-white text-[13.5px] font-[720]" style={{ background: BRAND.red }}>Order</Link>
                  <button className="text-[12.7px] text-[#554636] underline underline-offset-3">Directions</button>
                </div>
              </div>
            ))}
            {filtered.length===0 && <div className="text-[#7a6551]">No matches. Try “Austin” or “Dallas”.</div>}
          </div>

          <div className="bg-[#14141a] rounded-[28px] p-5 text-white">
            <div className="text-[12px] text-[#ffcc74] tracking-wider font-[700]">LIVE AVAILABILITY</div>
            <div className="mt-3 h-[360px] rounded-[18px] bg-[#1b1c25] border border-[#2a2a36] relative overflow-hidden"
              style={{ backgroundImage:"radial-gradient(#252636 1px, transparent 1px)", backgroundSize:"22px 22px"}}
            >
              {/* pins */}
              {STORES.slice(0,6).map((s,i)=> {
                const left = 14 + (i%3)*31
                const top = 20 + Math.floor(i/3)*34
                return (
                  <div key={s.id} className="absolute" style={{ left: left+"%", top: top+"%" }}>
                    <div className="w-3 h-3 rounded-full" style={{ background: BRAND.red }} />
                    <div className="mt-1 text-[10.5px] bg-white text-[#18181b] px-2 py-[3px] rounded shadow font-[650]">{s.city.split(" • ")[1] || s.city}</div>
                  </div>
                )
              })}
              <div className="absolute bottom-3 left-3 right-3 text-[11.7px] text-[#c8bda8]">Tap “Order” on the left to start a 4-min smash. Real-time grill queue visible in the Flare app.</div>
            </div>
            <div className="mt-4 text-[13.5px] text-[#d7c7b2]">524 open • 0 closed for cleaning • Avg wait: 4:12</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function AppDownloadPage() {
  return (
    <div className="bg-[#FFF7EC]" style={{ fontFamily:"Outfit, sans-serif" }}>
      <div className="max-w-[1160px] mx-auto px-4 sm:px-7 py-12 sm:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-[12px] tracking-widest text-[#c93a16] font-[760]">FLARE APP • v4.2</div>
            <h1 style={{ fontFamily:"Anton, sans-serif" }} className="text-[50px] sm:text-[70px] leading-[0.88] tracking-[-0.015em] mt-3 text-[#19161c]">
              ORDER IN<br/>TWO TAPS.<br/><span style={{ color: BRAND.red }}>EARN FAST.</span>
            </h1>
            <p className="mt-4 text-[17px] text-[#463932] max-w-[480px]">Re-order button. Curbside GPS ping. Flame points. App-only $14.90 combo 3–5pm daily.</p>

            <div className="mt-6 grid grid-cols-2 gap-3 text-[13.8px]">
              {[
                "1-pt per $1",
                "90 pts = free smash",
                "Curbside auto-detect",
                "Apple / Google Pay",
                "Birthday smash + shake",
                "Live grill timer",
              ].map(b=>(
                <div key={b} className="bg-white border border-[#ecd1ad] rounded-[14px] px-3 py-[11px] text-[#382a1d] font-[560]">{b}</div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#" className="px-5 py-[13px] rounded-full bg-[#16161c] text-white font-[700] text-[14.5px]">Download iOS</a>
              <a href="#" className="px-5 py-[13px] rounded-full bg-white border border-[#e1c7a2] font-[650] text-[14.5px]">Get Android</a>
            </div>
            <div className="mt-3 text-[12.8px] text-[#6a5744]">4.9★ • 210,492 ratings • 2.1M monthly orders</div>
          </div>

          <div className="bg-white rounded-[34px] border border-[#f0d7b5] shadow-[0_24px_80px_rgba(90,37,1,.10)] p-8 sm:p-10">
            <div className="flex items-start justify-between gap-6 flex-wrap">
              <div>
                <div className="text-[12px] font-[700] text-[#9b7350]">INSTALL IN 6 SECONDS</div>
                <div style={{ fontFamily:"Anton, sans-serif" }} className="text-[30px] leading-[1] mt-1">SCAN. EAT.</div>
                <div className="mt-5">
                  <div className="w-[170px] h-[170px] bg-white rounded-[18px] border border-[#ebcfab] flex items-center justify-center">
                    <svg viewBox="0 0 100 100" className="w-[134px] h-[134px]">
                      <rect width="100" height="100" fill="white"/>
                      {Array.from({length:49}).map((_,i)=>{
                        const on = ((i*7 + 11) % 13) < 6
                        const x = (i%7)*13 + 4
                        const y = Math.floor(i/7)*13 + 4
                        return on ? <rect key={i} x={x} y={y} width="9" height="9" fill="#151515"/> : null
                      })}
                      <rect x="2" y="2" width="28" height="28" fill="none" stroke="#111" strokeWidth="4"/>
                      <rect x="70" y="2" width="28" height="28" fill="none" stroke="#111" strokeWidth="4"/>
                      <rect x="2" y="70" width="28" height="28" fill="none" stroke="#111" strokeWidth="4"/>
                    </svg>
                  </div>
                  <div className="text-[12.5px] text-[#5d4934] mt-2">flare.app/install</div>
                </div>
              </div>

              <div className="w-[222px] h-[415px] rounded-[40px] border-[10px] border-[#0e1017] bg-[#FFF7EC] relative shadow-xl overflow-hidden">
                <div className="p-5 pt-9">
                  <div className="text-[11px] text-[#c24e15] font-[760] tracking-wider">FLARE • 4.2</div>
                  <div style={{ fontFamily:"Anton, sans-serif" }} className="text-[28px] leading-[0.92] mt-2">RE-ORDER<br/>1-TAP</div>
                  <div className="mt-4 bg-white rounded-2xl p-3 border border-[#f0d8b9]">
                    <div className="text-[12px] text-[#8b735c]">Last order</div>
                    <div className="font-[750]">Double Smash Combo</div>
                    <div className="text-[12.5px] text-[#6a5748] mt-1">Tap again → kitchen fires in 12s</div>
                  </div>
                  <div className="mt-4 text-[12.5px]">Flame points <b>242 / 90</b></div>
                  <div className="mt-2 h-[8px] bg-[#ffe8c3] rounded-full">
                    <div className="h-full w-[92%] rounded-full" style={{ background: BRAND.red }}/>
                  </div>
                  <button className="mt-5 w-full py-[12px] rounded-xl text-white font-[760]" style={{ background: BRAND.red }}>Fire my usual</button>
                  <div className="text-center text-[11.5px] text-[#7c6551] mt-2">Pickup in ~4:12</div>
                </div>
              </div>
            </div>

            <div className="mt-7 text-[13.6px] text-[#4a392b]">
              First app order: <b>Free Tallow Fries + Shake upgrade</b>. Code auto-applies: <span className="font-mono bg-[#fff0cf] px-2 py-1 rounded">FIRSTFLARE</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Cart Drawer
function CartDrawer({ open, onClose, lines, setQty, remove, subtotal, clear }:{
  open: boolean, onClose: ()=>void,
  lines: CartLine[], setQty: (id:string,qty:number)=>void, remove: (id:string)=>void,
  subtotal: number, clear: ()=>void
}) {
  const itemDetails = lines.map(l=>({
    ...l,
    item: MENU_ITEMS.find(m=>m.id===l.id)
  })).filter(x=>x.item)

  const delivery = subtotal > 0 ? 2.9 : 0
  const total = subtotal + delivery

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/44 z-[60]"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed right-0 top-0 h-[100dvh] w-[min(440px,100vw)] bg-[#FFF7EC] z-[70] shadow-2xl flex flex-col"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            <div className="px-5 sm:px-6 h-[68px] border-b border-[#f0d9b7] flex items-center justify-between bg-white/70">
              <div className="text-[18px] font-[750]">Your Bag</div>
              <button onClick={onClose} className="text-[13px] font-[650] text-[#654f37] px-3 py-2 rounded-full hover:bg-[#fff0d6]">Close ✕</button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5">
              {itemDetails.length===0 ? (
                <div className="text-center py-16">
                  <div style={{ fontFamily:"Anton, sans-serif" }} className="text-[34px] text-[#221f1b]">BAG IS EMPTY</div>
                  <div className="text-[14px] text-[#685643] mt-1">Add a Double Smash and claim the $14.90 combo.</div>
                  <Link onClick={onClose} to="/menu" className="inline-block mt-5 px-5 py-3 rounded-full text-white font-[700]" style={{ background: BRAND.red }}>Browse Menu</Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {itemDetails.map(({item, id, qty})=> item && (
                    <div key={id} className="bg-white rounded-[18px] border border-[#efd5b1] p-3 flex gap-3 items-center">
                      <img src={item.img} className="w-[76px] h-[68px] object-cover rounded-[12px]" alt="" />
                      <div className="flex-1 min-w-0">
                        <div className="font-[720] text-[15px] text-[#221c16] truncate">{item.name}</div>
                        <div className="text-[12.8px] text-[#7a6450]">{formatUSD(item.price)} ea</div>
                        <div className="mt-1.5 flex items-center gap-2">
                          <button onClick={()=>setQty(id, qty-1)} className="w-7 h-7 rounded-[8px] bg-[#fff2d9] text-[16px] font-[700]">−</button>
                          <span className="text-[14px] font-[680] w-6 text-center">{qty}</span>
                          <button onClick={()=>setQty(id, qty+1)} className="w-7 h-7 rounded-[8px] bg-[#fff2d9] text-[16px] font-[700]">+</button>
                          <button onClick={()=>remove(id)} className="ml-auto text-[11.7px] text-[#9b5b45] underline">Remove</button>
                        </div>
                      </div>
                      <div className="font-[760] text-[14.5px]">{formatUSD(item.price*qty)}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {itemDetails.length>0 && (
              <div className="border-t border-[#edd0a9] bg-white/85 px-5 sm:px-6 py-5 space-y-3">
                <div className="flex justify-between text-[14.5px] text-[#4a3a29]">
                  <span>Subtotal</span><b>{formatUSD(subtotal)}</b>
                </div>
                <div className="flex justify-between text-[14px] text-[#5d4b33]">
                  <span>Delivery / fees</span><span>{formatUSD(delivery)}</span>
                </div>
                <div className="flex justify-between text-[17px] font-[800]">
                  <span>Total</span><span>{formatUSD(total)}</span>
                </div>
                <button
                  onClick={()=>{ alert(`Order placed! Total ${formatUSD(total)}. ETA 22 min. Flame points +${Math.round(total)}.`); clear(); onClose(); }}
                  className="w-full py-[15px] rounded-[15px] font-[780] text-white text-[16px]"
                  style={{ background: BRAND.red }}
                >
                  Checkout • {formatUSD(total)}
                </button>
                <div className="text-[11.7px] text-center text-[#7a6551]">Apple Pay • Google Pay • Card • 18–26 min avg</div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

// Sticky bottom order bar (mobile)
function StickyOrderBar() {
  const { count, subtotal, openCart } = useCart()
  const location = useLocation()
  const hideOn = ["/app"]
  if (hideOn.includes(location.pathname)) return null
  if (count === 0) {
    return (
      <div className="fixed bottom-0 inset-x-0 z-[35] lg:hidden">
        <div className="mx-3 mb-3 bg-[#18151b] text-white rounded-[22px] shadow-[0_12px_40px_rgba(0,0,0,.34)] px-4 py-[12px] flex items-center justify-between" style={{ fontFamily:"Outfit, sans-serif" }}>
          <div>
            <div className="text-[11px] text-[#ffcc74] font-[700]">FLASH • $14.90</div>
            <div className="text-[14.5px] font-[700]">Double Smash Combo</div>
          </div>
          <Link to="/menu" className="px-4 py-[10px] rounded-full font-[750] text-[14px] text-[#19100a]" style={{ background: BRAND.amber }}>Order Now</Link>
        </div>
      </div>
    )
  }
  return (
    <div className="fixed bottom-0 inset-x-0 z-[35] lg:hidden">
      <div className="mx-3 mb-3 bg-[#18151b] text-white rounded-[22px] shadow-[0_12px_40px_rgba(0,0,0,.34)] px-4 py-[12px] flex items-center justify-between" style={{ fontFamily:"Outfit, sans-serif" }}>
        <div>
          <div className="text-[11px] text-[#ffcc74] font-[650]">{count} item{count>1?"s":""} • {formatUSD(subtotal)}</div>
          <div className="text-[14.5px] font-[700]">Bag ready — checkout</div>
        </div>
        <button onClick={openCart} className="px-4 py-[10px] rounded-full font-[770] text-[14px] text-white" style={{ background: BRAND.red }}>View Bag →</button>
      </div>
    </div>
  )
}

// Exit intent / scroll trigger popup
function ExitOffer() {
  const [show, setShow] = useState(false)
  const cart = useCart()
  const dismissed = useRef(false)

  useEffect(()=>{
    const onScroll = () => {
      if (dismissed.current) return
      const scrolled = window.scrollY / (document.body.scrollHeight - window.innerHeight)
      if (scrolled > 0.45) {
        setShow(true)
        dismissed.current = true
      }
    }
    const onMouse = (e: MouseEvent) => {
      if (dismissed.current) return
      if (e.clientY < 12) {
        setShow(true)
        dismissed.current = true
      }
    }
    window.addEventListener("scroll", onScroll)
    document.addEventListener("mouseout", onMouse)
    const t = setTimeout(()=>{ if(!dismissed.current){ setShow(true); dismissed.current = true } }, 28000)
    return ()=> { window.removeEventListener("scroll", onScroll); document.removeEventListener("mouseout", onMouse); clearTimeout(t) }
  }, [])

  if (!show) return null
  return (
    <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/55" onClick={()=>setShow(false)} />
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative w-[min(560px,96vw)] bg-[#FFF7EC] rounded-t-[28px] sm:rounded-[28px] p-6 sm:p-8 border border-[#f0d7b4] shadow-2xl"
        style={{ fontFamily:"Outfit, sans-serif" }}
      >
        <button onClick={()=>setShow(false)} className="absolute right-4 top-4 text-[13px] text-[#76614b]">Close ✕</button>
        <div className="text-[11px] tracking-widest text-[#c63b17] font-[780]">WAIT — ONE-TIME</div>
        <div style={{ fontFamily:"Anton, sans-serif" }} className="text-[34px] sm:text-[42px] leading-[0.93] mt-2 text-[#1a1818]">
          FREE FRIES<br/>ON FIRST ORDER
        </div>
        <p className="text-[14.8px] text-[#514238] mt-2">Drop email once. Get FREE Tallow Fries + Shake upgrade code instantly. $15+ order.</p>
        <form
          onSubmit={(e)=>{ e.preventDefault(); setShow(false); cart.add("crispy-fries"); alert("Code FIRSTFLARE added to your bag. Free fries unlocked.") }}
          className="mt-4 flex gap-2"
        >
          <input required type="email" placeholder="your email"
            className="flex-1 px-4 py-[13px] rounded-[13px] border border-[#e8c99f] bg-white outline-none" />
          <button className="px-5 py-[13px] rounded-[13px] text-white font-[750]" style={{ background: BRAND.red }}>Claim</button>
        </form>
        <div className="text-[11.8px] text-[#7d6650] mt-3">No spam. Unsubscribe anytime. 12,419 claimed this week.</div>
      </motion.div>
    </div>
  )
}

function ToastListener() {
  const [toast, setToast] = useState<string | null>(null)
  useEffect(()=>{
    const h = (e: Event) => {
      const ce = e as CustomEvent
      const id = ce.detail
      const item = MENU_ITEMS.find(m=>m.id===id)
      setToast(item ? `${item.name} added • ${formatUSD(item.price)}` : "Added to bag")
      setTimeout(()=>setToast(null), 1900)
    }
    window.addEventListener("flare-toast", h as EventListener)
    return ()=>window.removeEventListener("flare-toast", h as EventListener)
  },[])
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 16, opacity: 0 }}
          className="fixed z-[90] left-1/2 -translate-x-1/2 bottom-[90px] lg:bottom-6 bg-[#16161b] text-white px-4 py-[11px] rounded-full text-[13.5px] font-[600] shadow-xl"
          style={{ fontFamily: "Outfit, sans-serif" }}
        >
          {toast}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(()=>{ window.scrollTo({ top:0, behavior:"instant" as any }) }, [pathname])
  return null
}

function Shell() {
  return (
    <>
      <TopRibbon />
      <Navbar />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/offers" element={<OffersPage />} />
        <Route path="/locations" element={<LocationsPage />} />
        <Route path="/app" element={<AppDownloadPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
      <Footer />
      <StickyOrderBar />
      <ExitOffer />
      <ToastListener />
      {/* bottom safe space for sticky bar */}
      <div className="h-[84px] lg:h-0" />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <div className="min-h-screen bg-[#FFF7EC] antialiased" style={{ fontFamily:"Outfit, system-ui, -apple-system, Segoe UI, Roboto, sans-serif" }}>
          <style>{`
            @import url('https://fonts.googleapis.com/css2?family=Anton&family=Outfit:wght@400;500;600;700;800&display=swap');
            html, body { background:#FFF7EC; }
            ::selection { background:#FFC423; color:#1a0f07; }
            /* Smooth scroll */
            html { scroll-behavior: smooth; }
          `}</style>
          <Shell />
        </div>
      </CartProvider>
    </BrowserRouter>
  )
}