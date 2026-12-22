
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="navbar">
        <h1>MovieWatchlist</h1>

        <nav>
          <a href="#home">Home</a>
          <a href="#watchlist">My Watchlist</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <h2>Welcome to MovieWatchlist</h2>

          <p>
            Discover movies, organise your favourites,
            and keep track of what to watch next.
          </p>

          <button>Explore Movies</button>
        </section>

        <section className="movies" id="watchlist">
          <h2>Popular Movies</h2>
          <p>Your movie collection will appear here.</p>
        </section>
      </main>
    </div>
  )
}

export default App
