import React from 'react';
import './App.css';

function App() {
  return (
    <div>
      {/*header*/}
      <header className="header">
        <h1>Travel Blog</h1>
        <nav>
          <a href="Home">Home</a>
          <a href="About">About</a>
          <a href="Blog">Blog</a>
          <a hef="contact">Contact</a>
        </nav>
      </header>

      {/*About Section*/}
      <section id="about" className="section">
        <h2>About me.</h2>
        <p>Hello! I am Rakshitha.I love traveling and sharing my adventures with the world.</p>
      </section>

      {/*Blog Section*/}
      <section id="blog" className="section">
        <h2>Blog Posts</h2>

        <div className="post">
          <h3>Exploring Bali</h3>
          <p>Bali is full of beaches,temples and beautiful sunsets.</p>
        </div>

        <div className="post">
          <h3>Paris on budget</h3>
          <p>Tips for enjoying Paris without spending too much money.</p>
        </div>

        <div className="post">
          <h3>Hiking in Alps</h3>
          <p>Amazing mountains and great hiking experiences in Alps.</p>
        </div>
      </section>

      {/*footer*/}
      <footer className="footer">
       <p>Email: rakshi@example.com</p>
       <p>Follow on me.
        <a href="https://twitter.com">Twitter</a> and{" "}
        <a href="https://instagram.com">Instagram</a>
        </p> 
      </footer>
    </div>

  );
}

export default App;