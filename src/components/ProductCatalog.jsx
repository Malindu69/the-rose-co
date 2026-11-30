import React, { useState } from 'react';
import './ProductCatalog.css';

function ProductCard({ product, onAddToCart, isBouquet = false }) {
  const [count, setCount] = useState(1);

  const handleDecrement = (e) => {
    e.stopPropagation();
    if (count > 1) setCount(prev => prev - 1);
  };

  const handleIncrement = (e) => {
    e.stopPropagation();
    setCount(prev => prev + 1);
  };

  const handleAdd = () => {
    onAddToCart(product, count);
  };

  return (
    <div className="product-card glass-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" />
        {isBouquet && (
          <div className="card-preorder-badge">
            <span>🌸 Pre-Order</span>
          </div>
        )}
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        {product.description && <p className="product-description">{product.description}</p>}
        
        {isBouquet && (
          <div className="bouquet-perks">
            <span className="perk-tag">🎙️ Free Voice QR Tag</span>
            <span className="perk-tag">🎀 Signature Wrap</span>
          </div>
        )}

        <div className="product-footer">
          <div className="product-price-box">
            <span className="product-price">LKR {product.price.toLocaleString()}</span>
            {!isBouquet && <span className="product-price-unit">/ stem</span>}
          </div>

          <div className="card-actions-row">
            <div className="card-qty-selector">
              <button 
                type="button" 
                className="card-qty-btn" 
                onClick={handleDecrement}
                disabled={count <= 1}
                aria-label="Decrease quantity"
              >−</button>
              <span className="card-qty-value">{count}</span>
              <button 
                type="button" 
                className="card-qty-btn" 
                onClick={handleIncrement}
                aria-label="Increase quantity"
              >+</button>
            </div>

            <button 
              className="btn btn-primary card-add-btn" 
              onClick={handleAdd}
            >
              🛒 Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductCatalog({ onAddToCart, onGoToBuilder }) {

  // Signature curated bouquet collections (Exclusively: Red Rose, Chrysanthemum, Lily, Orchid, Baby's Breath)
  const bouquets = [
    {
      id: 201,
      name: "The Classic Red Romance",
      description: "Velvety fresh red roses cushioned in fluffy white baby's breath, wrapped in dramatic black matte paper.",
      price: 4800,
      image: "/bouquet-red-romance.jpg"
    },
    {
      id: 202,
      name: "White Lily & Baby's Breath Serenity",
      description: "Majestic, fragrant white oriental lilies nestled in a delicate cloud of fresh baby's breath with soft pink wrap.",
      price: 5500,
      image: "/bouquet-lily-serenity.jpg"
    },
    {
      id: 203,
      name: "Royal Orchid Elegance",
      description: "Graceful, long-lasting exotic orchid stems accented with ethereal baby's breath in frosted luxury wrap.",
      price: 6200,
      image: "/bouquet-orchid-elegance.jpg"
    },
    {
      id: 204,
      name: "Golden Chrysanthemum Sunshine",
      description: "Vibrant, uplifting chrysanthemums paired with fluffy baby's breath in natural eco-chic kraft wrapping.",
      price: 3800,
      image: "/bouquet-chrysanthemum-sunshine.jpg"
    },
    {
      id: 205,
      name: "Pure Whisper Baby's Breath Cloud",
      description: "An ethereal, dreamy giant cloud bouquet of pure white baby's breath (Gypsophila) tied with a satin ribbon.",
      price: 3500,
      image: "/bouquet-babys-breath-cloud.jpg"
    },
    {
      id: 206,
      name: "The Imperial Rose & Lily Harmony",
      description: "Our grandest arrangement combining bold crimson red roses, fragrant oriental lilies, and baby's breath.",
      price: 6800,
      image: "/bouquet-rose-lily-harmony.jpg"
    },
    {
      id: 207,
      name: "Rose & Chrysanthemum Delight",
      description: "Velvety red roses harmonized with crisp white chrysanthemums and airy baby's breath in Korean style wrap.",
      price: 4500,
      image: "/bouquet-rose-chrysanthemum.jpg"
    },
    {
      id: 208,
      name: "Orchid & Lily Whispering Grace",
      description: "A premium statement arrangement featuring exotic orchid sprays, fragrant white lilies, and baby's breath.",
      price: 6500,
      image: "/bouquet-orchid-whisper.jpg"
    }
  ];

  const rawFlowers = [
    {
      id: 101,
      name: "Red Rose",
      description: "Fresh premium velvety long-stemmed red roses.",
      price: 250,
      image: "/flower-red-rose.jpg"
    },
    {
      id: 102,
      name: "Chrysanthemum",
      description: "Fresh, vibrant crisp chrysanthemum blooms.",
      price: 180,
      image: "/flower-chrysanthemum.jpg"
    },
    {
      id: 103,
      name: "Lily",
      description: "Elegant, fragrant oriental lilies.",
      price: 320,
      image: "/flower-lily.jpg"
    },
    {
      id: 104,
      name: "Orchid",
      description: "Exotic, long-lasting premium orchid stems.",
      price: 400,
      image: "/flower-orchid.jpg"
    },
    {
      id: 105,
      name: "Baby's Breath",
      description: "Delicate fluffy white cloud filler blooms.",
      price: 150,
      image: "/flower-babys-breath.jpg"
    }
  ];

  return (
    <section id="shop" className="catalog-section">
      <div className="container">
        
        {/* Section 1: Pre-Made Bouquets */}
        <div id="bouquets" className="catalog-category">
          <div className="catalog-header">
            <span className="category-tag">💐 Signature Collections</span>
            <h2>Browse <span className="text-gradient">Our Bouquets</span></h2>
            <p>Signature curated bouquets handcrafted fresh upon pre-order with our fresh Red Roses, Lilies, Orchids, Chrysanthemums &amp; Baby's Breath. Each comes with a complimentary Voice QR tag.</p>
          </div>

          <div className="product-grid bouquet-grid">
            {bouquets.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={onAddToCart}
                isBouquet={true}
              />
            ))}
          </div>

          {/* CTA to Custom Builder */}
          <div className="custom-cta-banner">
            <div className="custom-cta-content">
              <span className="custom-cta-icon">🎨</span>
              <div>
                <h3>Want something unique?</h3>
                <p>Design your own bouquet stem-by-stem, pick your wrapping & create something truly personal.</p>
              </div>
              <button className="btn btn-primary" onClick={onGoToBuilder}>
                Design Custom Bouquet →
              </button>
            </div>
          </div>
        </div>

        {/* Section 2: Single Stems (at bottom) */}
        <div id="stems" className="catalog-category stems-category">
          <div className="catalog-header">
            <span className="category-tag">🌿 Fresh Stems</span>
            <h2>Single <span className="text-gradient">Flowers & Loose Bunches</span></h2>
            <p>High-quality farm-fresh individual stems and loose bunches — perfect for a vase, DIY arranging, or a simple heartfelt gesture.</p>
          </div>
          <div className="product-grid">
            {rawFlowers.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={onAddToCart}
                isBouquet={false}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default ProductCatalog;
