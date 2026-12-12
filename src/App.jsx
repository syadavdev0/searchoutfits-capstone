import React, { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import { categories, products } from './data.js';

const money = n => `₹${n.toLocaleString('en-IN')}`;
function readCart(){ try { return JSON.parse(localStorage.getItem('searchoutfits-cart')) || []; } catch { return []; } }

function Header({cartCount}) {
  return <header className="header"><div className="nav-wrap">
    <Link className="logo" to="/">Search<span>Outfits.</span><small>DISCOVER FASHION. SHOP SMART.</small></Link>
    <nav><NavLink to="/" end>Home</NavLink><NavLink to="/shop">Shop</NavLink><a href="/#story">Our story</a></nav>
    <Link className="cart-link" to="/cart" aria-label={`Shopping cart, ${cartCount} items`}>Bag <b>{cartCount}</b></Link>
  </div></header>;
}
function Footer(){return <footer className="footer"><div><Link className="logo" to="/">Search<span>Outfits.</span></Link><p>Discover fashion. Shop smart.</p></div><p>© {new Date().getFullYear()} SearchOutfits. Demo storefront for educational use.</p></footer>;}

function ProductCard({product,onAdd}) {
  return <article className="product-card">
    <Link to={`/product/${product.id}`} className="product-image"><img src={product.image} alt={product.name} loading="lazy"/><span>{product.tag}</span></Link>
    <div className="product-info"><p className="category">{product.category}</p><Link to={`/product/${product.id}`} className="product-name">{product.name}</Link>
      <div className="price-row"><strong>{money(product.price)}</strong><del>{money(product.oldPrice)}</del><small>★ {product.rating}</small></div>
      <button className="add-small" onClick={()=>onAdd(product.id)}>Add to bag +</button>
    </div>
  </article>;
}
function Home({onAdd}) {
  return <><section className="hero"><div className="hero-copy"><p className="eyebrow">STYLE THAT FITS YOUR BUDGET</p><h1>Find your look.<br/><em>Own your style.</em></h1><p className="hero-text">Thoughtful fashion finds, everyday essentials and fresh outfit inspiration — all in one place.</p><Link className="button dark" to="/shop">Explore the collection <span>↗</span></Link><div className="hero-note">CURATED FINDS · SMART PRICES · EVERYDAY STYLE</div></div><div className="hero-image"><img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1400&auto=format&fit=crop&q=85" alt="Friends enjoying a fashion shopping day"/></div></section>
  <section className="section categories-section"><div className="section-top"><div><p className="eyebrow">A LITTLE SOMETHING FOR EVERY STYLE</p><h2>Shop by category</h2></div><Link className="under-link" to="/shop">View all products ↗</Link></div><div className="category-grid">
    <Link to="/shop?category=Casual" className="category-tile casual"><span>01 / EVERYDAY</span><strong>Casual<br/>essentials</strong><b>Explore ↗</b></Link>
    <Link to="/shop?category=Ethnic%20%26%20Dresses" className="category-tile ethnic"><span>02 / CULTURE & COMFORT</span><strong>Ethnic &<br/>dresses</strong><b>Explore ↗</b></Link>
    <Link to="/shop?category=Accessories" className="category-tile accessories"><span>03 / FINISHING TOUCHES</span><strong>Accessories</strong><b>Explore ↗</b></Link>
  </div></section>
  <section className="section featured"><div className="section-top"><div><p className="eyebrow">THE CURRENT EDIT</p><h2>Popular picks</h2></div><Link className="under-link" to="/shop">Shop the edit ↗</Link></div><div className="product-grid">{products.slice(0,4).map(p=><ProductCard key={p.id} product={p} onAdd={onAdd}/>)}</div></section>
  <section className="story" id="story"><p className="eyebrow">GOOD STYLE SHOULD FEEL GOOD</p><h2>More style. Less second-guessing.</h2><p>SearchOutfits is a fashion discovery concept built around affordable finds, useful inspiration and smarter shopping decisions.</p><Link to="/shop" className="button light">Find your next favourite ↗</Link></section></>;
}
function Shop({onAdd}) {
  const params = new URLSearchParams(window.location.search);
  const [category,setCategory]=useState(params.get('category') || 'All');
  const [query,setQuery]=useState('');
  const [sort,setSort]=useState('featured');
  const filtered=useMemo(()=>products.filter(p=>(category==='All'||p.category===category)&&p.name.toLowerCase().includes(query.toLowerCase())).sort((a,b)=>sort==='low'?a.price-b.price:sort==='high'?b.price-a.price:0),[category,query,sort]);
  return <main className="page section"><div className="page-heading"><p className="eyebrow">THE SEARCHOUTFITS EDIT</p><h1>Find your next favourite.</h1><p>Easy-to-style pieces, curated with your budget in mind.</p></div>
    <div className="shop-controls"><div className="filters">{categories.map(c=><button key={c} onClick={()=>setCategory(c)} className={category===c?'selected':''}>{c}</button>)}</div><div className="search-sort"><input aria-label="Search products" placeholder="Search the collection..." value={query} onChange={e=>setQuery(e.target.value)}/><select aria-label="Sort products" value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div></div>
    <p className="result-count">{filtered.length} products</p><div className="product-grid">{filtered.map(p=><ProductCard key={p.id} product={p} onAdd={onAdd}/>)}</div>{!filtered.length&&<div className="empty"><h2>No matches found</h2><p>Try another search or category.</p></div>}
  </main>;
}
function ProductDetail({onAdd}) {
  const {id}=useParams(); const product=products.find(p=>p.id===Number(id));
  if(!product)return <main className="page section empty"><h1>Product not found</h1><Link to="/shop">Back to shop</Link></main>;
  return <main className="detail section"><img src={product.image} alt={product.name}/><div><p className="eyebrow">{product.category} / PRODUCT DETAILS</p><h1>{product.name}</h1><p className="rating">★ {product.rating} · Curated pick</p><div className="detail-price">{money(product.price)} <del>{money(product.oldPrice)}</del></div><p className="detail-description">{product.description}</p><p className="shipping">✓ Easy everyday styling<br/>✓ Budget-conscious pick<br/>✓ Demo product listing</p><button className="button dark" onClick={()=>onAdd(product.id)}>Add to bag ↗</button><p className="disclosure">This is a demonstration catalog. Product listings and prices are sample data, not live offers.</p></div></main>;
}
function Cart({cart,setCart}) {
 const items=cart.map(row=>({...row,product:products.find(p=>p.id===row.id)})).filter(row=>row.product);
 const total=items.reduce((sum,row)=>sum+row.product.price*row.qty,0);
 const change=(id,delta)=>setCart(old=>old.map(x=>x.id===id?{...x,qty:Math.max(1,x.qty+delta)}:x));
 const remove=id=>setCart(old=>old.filter(x=>x.id!==id));
 return <main className="page section"><div className="page-heading"><p className="eyebrow">YOUR PICKS</p><h1>Shopping bag</h1></div>{!items.length?<div className="empty"><h2>Your bag is waiting</h2><p>Discover something you love.</p><Link className="button dark" to="/shop">Explore products</Link></div>:<div className="cart-layout"><div className="cart-items">{items.map(({product:p,qty})=><article className="cart-item" key={p.id}><img src={p.image} alt={p.name}/><div className="cart-item-info"><b>{p.name}</b><span>{money(p.price)}</span><div className="quantity"><button onClick={()=>change(p.id,-1)} aria-label="Decrease quantity">−</button><span>{qty}</span><button onClick={()=>change(p.id,1)} aria-label="Increase quantity">+</button><button className="remove" onClick={()=>remove(p.id)}>Remove</button></div></div></article>)}</div><aside className="summary-box"><h2>Order summary</h2><p><span>Subtotal</span><b>{money(total)}</b></p><p><span>Shipping</span><b>Calculated later</b></p><div className="total"><span>Estimated total</span><b>{money(total)}</b></div><button className="button dark full" onClick={()=>alert('This capstone is a demo storefront. Checkout/payment is not connected.')}>Continue to checkout</button><small>Demo only — no payment will be taken.</small></aside></div>}</main>;
}
export default function App(){
 const [cart,setCart]=useState(readCart);
 useEffect(()=>{localStorage.setItem('searchoutfits-cart',JSON.stringify(cart));},[cart]);
 const add=id=>setCart(old=>{const found=old.find(x=>x.id===id);return found?old.map(x=>x.id===id?{...x,qty:x.qty+1}:x):[...old,{id,qty:1}];});
 const count=cart.reduce((s,x)=>s+x.qty,0);
 return <><Header cartCount={count}/><Routes><Route path="/" element={<Home onAdd={add}/>}/><Route path="/shop" element={<Shop onAdd={add}/>}/><Route path="/product/:id" element={<ProductDetail onAdd={add}/>}/><Route path="/cart" element={<Cart cart={cart} setCart={setCart}/>}/><Route path="*" element={<main className="empty section"><h1>Page not found</h1><Link to="/">Go home</Link></main>}/></Routes><Footer/></>;
}
