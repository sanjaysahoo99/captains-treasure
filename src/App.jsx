import { useState } from "react";
import {
  Anchor, Compass, LayoutDashboard, User, MapPin,
  Dumbbell, Gamepad2, Activity, Camera, Trophy,
  Music, Code2, Settings, Search, Bell, ChevronRight,
  Waves, Ship, Star, Menu, X
} from "lucide-react";
import "./App.css";

const menu = [
  { name: "Captain's Dashboard", icon: LayoutDashboard },
  { name: "Captain's Identity", icon: User },
  { name: "My Territory", icon: MapPin },
  { name: "Treasure Collection", icon: Trophy },
  { name: "Fitness Island", icon: Dumbbell },
  { name: "TECH Deck", icon: Code2 },
  { name: "Physical Stats", icon: Activity },
  { name: "Instagram Port", icon: Camera },
  { name: "Music Island", icon: Music },
  { name: "Ship Settings", icon: Settings },
];

const cards = [
  {
  name: "Captain's Identity",
  desc: "Know the Captain- The story behind the captain",
  image: "/images/me.jpeg",
  icon: "⚓"
  },
  {
    name: "Treasure Collection",
    desc: "	A collection of my favourite sips and treasures",
    image: "/images/Mnr.jpeg",
    icon: "🏆"
  },
  {
    name: "Fitness Island",
    desc: "	Where legends are made and battles are won",
    image: "/images/Fitness.jpeg",
    icon: "💪"
  },
  {
    name: "Tech Deck",
    desc: "Enter the game. Own the battlefield",
    image: "/images/game.jpeg",
    icon: "🎮"
  },
  {
    name: "Physical Stats",
    desc: "Numbers don't lie. Progress speaks",
    image: "/images/phy.jpeg",
    icon: "📊"
  },
  {
    name: "Instagram Port",
    desc: "Moments worth sharing, memories worth keeping",
    image: "/images/in2.png",
    icon: "📸"
  },
  {
    name: "Music Island",
    desc: "	Every mood has its own soundtrack",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800",
    icon: "🎧"
  },
  {
    name: "My Territory",
    desc: "Captain's Secret Bases-Every corner has a story to tell",
    image: "/images/captain.jpeg",
    icon: "💻"
  },
];

const drinks = [
  {
    name: "Red Bull",
    category: "Energy Drink",
    image: "https://images.unsplash.com/photo-1622543925917-763c34d1a86e?w=700",
    rating: "9.5/10",
    description: "A classic energy drink."
  },
  {
    name: "Monster",
    category: "Energy Drink",
    image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=700",
    rating: "9.2/10",
    description: "Bold energy for the adventure."
  },
  {
    name: "Sting",
    category: "Energy Drink",
    image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=700",
    rating: "9.0/10",
    description: "A fizzy favourite."
  },
  {
    name: "Coca-Cola",
    category: "Soft Drink",
    image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=700",
    rating: "9.4/10",
    description: "A timeless classic."
  },
  {
    name: "Sprite",
    category: "Soft Drink",
    image: "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=700",
    rating: "8.8/10",
    description: "Cool and refreshing."
  },
];

function App() {
  const [active, setActive] = useState("Captain's Dashboard");
  const [selected, setSelected] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [search, setSearch] = useState("");

  const isDashboard = active === "Captain's Dashboard";
  const isTreasure = active === "Treasure Collection";
  const isIdentity = active === "Captain's Identity";
  const isInstagram = active === "Instagram Port";

  const filteredCards = cards.filter(card =>
    card.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-shell">

      {/* LEFT SIDEBAR */}
      <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>

        <div className="brand">
          <div className="brand-logo"><Anchor size={32} /></div>
          <h1>CAPTAIN'S<br /><span>TREASURE</span></h1>
          <p>Explore the world behind<br />the Captain.</p>
          <button className="close-menu" onClick={() => setMobileMenu(false)}>
            <X />
          </button>
        </div>

        <nav className="navigation">
          {menu.map(({ name, icon: Icon }) => (
            <button
              key={name}
              className={`nav-item ${active === name ? "active" : ""}`}
              onClick={() => {
                setActive(name);
                setSelected(null);
                setMobileMenu(false);
              }}
            >
              <Icon size={19} />
              <span>{name}</span>
              {active === name && <ChevronRight size={16} />}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <Compass size={25} />
          <span>SAIL BEYOND<br />THE ORDINARY</span>
        </div>
      </aside>

      {mobileMenu && (
        <div className="overlay" onClick={() => setMobileMenu(false)} />
      )}

      {/* MAIN CONTENT */}
      <main className="main-content">

        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMobileMenu(true)}>
            <Menu />
          </button>

          <div className="search-box">
            <Search size={19} />
            <input
              placeholder="Search the treasure... (e.g. gym, drinks, games)"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <span>Ctrl + K</span>
          </div>

          <div className="top-profile">
            <button className="notification"><Bell size={20} /></button>
            <div className="profile-avatar">⚓</div>
            <div>
              <b>Captain Sanjay</b>
              <small>Explorer</small>
            </div>
          </div>
        </header>

        {isDashboard ? (
          <section className="dashboard">

            <div className="welcome">
              <div className="welcome-kicker">
                <Waves size={17} /> WELCOME ABOARD
              </div>

              <h2>Ahoy, <span>Captain Sanjay!</span> ☠️</h2>
              <p>No compass needed when purpose leads the way.</p>

              <div className="welcome-tags">
                <span>📅 November 2026</span>
                <span>📍 Bhubaneswar, Odisha</span>
                <span>🌤️ Your Adventure Begins</span>
              </div>

              <div className="welcome-ship"><Ship size={110} /></div>
            </div>

            <div className="gallery-heading">
              <div>
                <small>DISCOVER YOUR WORLD</small>
                <h2>Your Adventures</h2>
              </div>
              <span>8 DESTINATIONS</span>
            </div>

            <div className="card-grid">
              {filteredCards.map(card => (
                <button
                  className="destination-card"
                  key={card.name}
                  onClick={() => {
                    setActive(card.name);
                    setSelected(null);
                    setSearch("");
                  }}
                >
                  <img src={card.image} alt={card.name} />
                  <div className="card-shade" />
                  <span className="card-icon">{card.icon}</span>
                  <div className="card-content">
                    <h3>{card.name}</h3>
                    <p>{card.desc}</p>
                  </div>
                  <span className="card-arrow">→</span>
                </button>
              ))}
            </div>

          </section>
        ) : (
          <section className="inside-page">

  <div className="page-kicker">
    <Waves size={17} /> CAPTAIN'S PERSONAL LOGBOOK
  </div>

  {isIdentity ? (

    <div className="identity-page">

      {/* HERO SECTION */}
      <div className="identity-hero">

        <div className="identity-intro">
          <span className="identity-label">⚓ WELCOME TO CAPTAIN'S DETAILS</span>

          <h1>
            Hey, I'm <span>Sanjay Kumar Sahoo</span>
          </h1>

           <br></br>

          <p>
            The Captain Behind Captain's Treasure.<br></br>
            A little introduction about me and my journey.
          </p>

          <div className="identity-location">
            <MapPin size={18} />
            Present Hunting: Bhubaneswar, Odisha, India
          </div>
        </div>

        <div className="identity-photo">
          <img src="/images/in.jpeg" alt="Captain Sanjay" />
        </div>

      </div>


      {/* ABOUT ME */}
      <div className="identity-section">
        <div className="identity-heading">
          <span>📖</span>
          <div>
            <small>THE STORY BEHIND THE CAPTAIN</small>
            <h2>About Me</h2>
          </div>
        </div>

       <p className="identity-description">
  Hey! I'm Sanjay Kumar Sahoo, a fun-loving and adventurous person
  who believes life is all about experiences, challenges and making
  unforgettable memories. I love sports, fitness and spending time
  at the gym. Staying active, pushing my limits and trying new things
  keep me motivated. Whether it's playing sports, exploring new
  places, enjoying music or simply having a good time with friends,
  I love making every moment count. Welcome to my little world!
</p>
      </div>


      {/* PERSONAL DETAILS */}
      <div className="identity-section">
        <div className="identity-heading">
          <span>🧭</span>
          <div>
            <small>GET TO KNOW ME</small>
            <h2>Personal Details</h2>
          </div>
        </div>

        <div className="identity-grid">

          <div className="identity-card">
            <span>👤</span>
            <small>FULL NAME</small>
            <h3>Sanjay Kumar Sahoo</h3>
          </div>

          <div className="identity-card">
            <span>📅</span>
            <small>BIRTH DAY</small>
            <h3>15th JAN</h3>
          </div>

          <div className="identity-card">
            <span>🌍</span>
            <small>COUNTRY</small>
            <h3>India</h3>
          </div>

          <div className="identity-card">
            <span>⚓</span>
            <small>NICKNAME</small>
            <h3>Babu</h3>
          </div>

        </div>
      </div>


      {/* FAVOURITES */}
      <div className="identity-section">
        <div className="identity-heading">
          <span>❤️</span>
          <div>
            <small>THINGS I LOVE</small>
            <h2>My Favourites</h2>
          </div>
        </div>

        <div className="identity-grid">

          <div className="identity-card">
            <span>🍕</span>
            <small>FAVOURITE FOOD</small>
            <h3>ANYTHING ON CHICKEN</h3>
          </div>

          <div className="identity-card">
            <span>🥤</span>
            <small>FAVOURITE DRINK</small>
            <h3>REDBULL COLD BREW </h3>
          </div>

          <div className="identity-card">
            <span>🎵</span>
            <small>FAVOURITE MUSIC</small>
            <h3>AFTER DARK ,
              YOU'R NOT HERE I REALLY MISS U , SOLANCE
            </h3>
          </div>

          <div className="identity-card">
            <span>🎮</span>
            <small>FAVOURITE MOVIE</small>
            <h3>THE SHAWSHANK REDEMPTION</h3>
          </div>

        </div>
      </div>


      {/* BEYOND THE HORIZON */}
      <div className="identity-section">
        <div className="identity-heading">
          <span>🌊</span>
          <div>
            <small>MY WORLD OUTSIDE THE ORDINARY</small>
            <h2>Beyond the Horizon</h2>
          </div>
        </div>

        <div className="horizon-grid">
          <div>💪 <span>Fitness</span></div>
          <div>🎮 <span>Gaming</span></div>
          <div>🎧 <span>Music</span></div>
          <div>🌍 <span>Exploring</span></div>
        </div>
      </div>


      {/* CAPTAIN'S PHILOSOPHY */}
      <div className="captain-quote">
        <span>⚓ CAPTAIN'S PHILOSOPHY</span>
        <h2>"Every journey begins with the courage to explore."</h2>
        <p>— Captain Sanjay</p>
      </div>

    </div>

  ) : isTreasure ? (

    selected ? (
      <div className="drink-detail">
        <img src={selected.image} alt={selected.name} />
        <div>
          <small>CAPTAIN'S FAVOURITE</small>
          <h3>{selected.name}</h3>
          <p>{selected.description}</p>
          <p>Category: {selected.category}</p>
          <div className="drink-rating">
            <Star fill="currentColor" /> {selected.rating}
          </div>
          <button className="gold-button" onClick={() => setSelected(null)}>
            ← Back to collection
          </button>
        </div>
      </div>
    ) : (
      <div className="card-grid drink-grid">
        {drinks.map(drink => (
          <button
            className="destination-card"
            key={drink.name}
            onClick={() => setSelected(drink)}
          >
            <img src={drink.image} alt={drink.name} />
            <div className="card-shade" />
            <div className="card-content">
              <h3>{drink.name}</h3>
              <p>{drink.category}</p>
            </div>
            <span className="card-arrow">→</span>
          </button>
        ))}
      </div>
    )

  ) : isInstagram ? (

    <div className="instagram-page">

      <div className="instagram-profile">

        <img
          src="/images/insta.png"
          alt="My Instagram"
          className="instagram-image"
        />

        <div className="instagram-info">
          <span>📸 MY SOCIAL WORLD</span>
          <h2>Follow My Journey</h2>

          <p>
            A glimpse of my life, favourite moments,
            adventures and memories.
          </p>

          <a
            href="https://www.instagram.com/sanjay_fr_/"
            target="_blank"
            rel="noopener noreferrer"
            className="instagram-button"
          >
            📷 Visit My Instagram ↗
          </a>
        </div>

      </div>

    </div>

  ) : (

    <div className="coming-soon">
      <div>⚓</div>
      <h3>This island awaits exploration.</h3>
      <p>We'll add your personal collection here next.</p>
      <button
        className="gold-button"
        onClick={() => setActive("Captain's Dashboard")}
      >
        Return to Dashboard
      </button>
    </div>

  )}

</section>
        )}

        <footer>✦ CRAFTED FOR THE CAPTAIN ✦ SAIL BEYOND THE ORDINARY</footer>
      </main>
    </div>
  );
}

export default App;