import React, { useState, useEffect } from 'react';
import './App.css';

const PRODUITS = [
  { id: 1, nom: "iPhone 15 Pro", prix: 1200000, img: "📱", stock: 5 },
  { id: 2, nom: "Samsung S24 Ultra", prix: 1150000, img: "📱", stock: 8 },
  { id: 3, nom: "MacBook Air M2", prix: 950000, img: "💻", stock: 3 },
  { id: 4, nom: "Baskets Nike Air", prix: 85000, img: "👟", stock: 12 },
  { id: 5, nom: "iPad Pro M2", prix: 750000, img: "📱", stock: 4 },
  { id: 6, nom: "AirPods Pro 2", prix: 185000, img: "🎧", stock: 15 },
  { id: 7, nom: "PS5 Slim", prix: 420000, img: "🎮", stock: 6 },
  { id: 8, nom: "Robuste Polo", prix: 35000, img: "👕", stock: 20 },
  { id: 9, nom: "Sacoche Laptop", prix: 28000, img: "🎒", stock: 10 },
  { id: 10, nom: "Montre Apple", prix: 320000, img: "⌚", stock: 7 },
  { id: 11, nom: "Clavier Mécanique", prix: 95000, img: "⌨️", stock: 9 },
  { id: 12, nom: "Souris Gaming", prix: 45000, img: "🖱️", stock: 14 }
];

function App() {
  const [panier, setPanier] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('panierEIT');
    if (saved) setPanier(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('panierEIT', JSON.stringify(panier));
  }, [panier]);

  const ajouterPanier = (produit) => {
    setPanier(prev => [...prev, produit]);
  };

  const supprimerPanier = (id) => {
    setPanier(prev => prev.filter(item => item.id !== id));
  };

  const total = panier.reduce((sum, item) => sum + item.prix, 0);

  return (
    <div className="App" style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1a365d 0%, #2d5aa0 100%)',
      color: 'white', padding: '2rem', fontFamily: 'Segoe UI, sans-serif'
    }}>
      <h1 style={{ 
        fontSize: '2.8rem', textAlign: 'center', marginBottom: '2rem',
        background: 'linear-gradient(45deg, #60a5fa, #10b981)', 
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
      }}>
        🛒 E-Commerce EIT ISEP Dakar
      </h1>

      {panier.length > 0 && (
        <div style={{
          position: 'fixed', top: '20px', right: '20px', background: '#10b981',
          color: 'white', padding: '0.5rem 1rem', borderRadius: '25px',
          fontWeight: 'bold', boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
        }}>
          🛍️ {panier.length}
        </div>
      )}

      <div style={{ 
        display: 'flex', gap: '2rem', flexWrap: 'wrap', 
        justifyContent: 'center', marginTop: '3rem'
      }}>
        {PRODUITS.map(produit => (
          <div key={produit.id} style={{
            background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)',
            padding: '1.8rem', borderRadius: '20px', width: '280px', 
            textAlign: 'center', boxShadow: '0 8px 32px rgba(0,0,0,0.2)'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>{produit.img}</div>
            <h3 style={{ margin: '0.5rem 0', fontSize: '1.3rem' }}>{produit.nom}</h3>
            <p style={{ fontSize: '1.6rem', color: '#10b981', fontWeight: 'bold' }}>
              {produit.prix.toLocaleString()} FCFA
            </p>
            <button onClick={() => ajouterPanier(produit)} style={{
              background: '#10b981', color: 'white', border: 'none',
              padding: '1rem 2.5rem', borderRadius: '30px', cursor: 'pointer',
              fontSize: '1.1rem', fontWeight: 'bold', width: '100%'
            }}>
              ➕ Ajouter au panier
            </button>
          </div>
        ))}
      </div>

      {panier.length > 0 && (
        <div style={{
          background: 'rgba(255,255,255,0.1)', margin: '4rem auto 2rem', 
          padding: '2.5rem', borderRadius: '25px', maxWidth: '700px'
        }}>
          <h2 style={{ textAlign: 'center', fontSize: '2rem' }}>
            🛍️ Panier ({panier.length})
          </h2>
          <div style={{ maxHeight: '300px', overflowY: 'auto', marginBottom: '2rem' }}>
            {panier.map((item, index) => (
              <div key={index} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                background: 'rgba(255,255,255,0.1)', padding: '1rem', marginBottom: '1rem',
                borderRadius: '12px'
              }}>
                <div>
                  <div style={{ fontWeight: 'bold' }}>{item.nom}</div>
                  <div style={{ color: '#10b981' }}>{item.prix.toLocaleString()} FCFA</div>
                </div>
                <button onClick={() => supprimerPanier(item.id)} style={{
                  background: '#ef4444', color: 'white', border: 'none',
                  width: '35px', height: '35px', borderRadius: '50%', cursor: 'pointer'
                }}>
                  ×
                </button>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', fontSize: '1.8rem' }}>
            <div style={{ fontWeight: 'bold', color: '#10b981' }}>
              💰 TOTAL: {total.toLocaleString()} FCFA
            </div>
            <button style={{
              background: '#10b981', color: 'white', border: 'none',
              padding: '1.2rem 4rem', borderRadius: '30px', fontSize: '1.3rem',
              cursor: 'pointer', marginTop: '1rem'
            }}>
              🛒 Commander
            </button>
          </div>
        </div>
      )}

      <p style={{ textAlign: 'center', marginTop: '4rem', opacity: 0.9 }}>
        Ibrahima Tall - EIT ISEP Abdoulaye LY Thiès - Projet 6/7 🚀
      </p>
    </div>
  );
}

export default App;
