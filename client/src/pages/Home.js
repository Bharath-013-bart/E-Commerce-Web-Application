import React from 'react';

function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <h1>Welcome to E-Commerce Store</h1>
        <p>Discover amazing products at great prices</p>
        <a href="/products" className="btn btn-primary">Shop Now</a>
      </section>
    </div>
  );
}

export default Home;
