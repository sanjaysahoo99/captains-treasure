import { useState, useEffect } from "react";
import {
  Anchor, Compass, LayoutDashboard, User, MapPin,
  Dumbbell, Gamepad2, Activity, Camera, Trophy,
  Music, Code2, Settings, Search, Bell, ChevronRight,
  Waves, Ship, Star, Menu, X, ArrowRight
} from "lucide-react";
import "./App.css";

const menu = [
  { name: "Captain's Dashboard", icon: LayoutDashboard },
  { name: "Captain's Identity", icon: User },
  { name: "Developer's Cove", icon: Code2 },
  { name: "Treasure Collection", icon: Trophy },
  { name: "My Territory", icon: MapPin },
  { name: "Fitness", icon: Dumbbell },
  { name: "Social Port", icon: Camera },
  { name: "Ship Settings", icon: Settings },
];

const cards = [
  {
    name: "Captain's Identity",
    desc: "Know the Captain — the story, personality and interests behind the journey.",
    image: "/images/me.jpeg",
    icon: User,
  },
  {
    name: "Developer's Cove",
    desc: "Where ideas turn into code, projects and creative work.",
    image: "/images/imagescode.webp",
    icon: Code2,
  },
  {
    name: "Treasure Collection",
    desc: "A collection of my favourite sips and personal treasures.",
    image: "/images/Mnr.jpeg",
    icon: Trophy,
  },
  {
    name: "Fitness",
    desc: "Discover my training routine, fitness goals and progress.",
    image: "/images/Fitness.jpeg",
    icon: Dumbbell,
  },
  {
    name: "Social Port",
    desc: "Moments worth sharing, connections and memories worth keeping.",
    image: "/images/ln.jpeg",
    icon: Camera,
  },
  {
    name: "My Territory",
    desc: "Explore the places I love, the journeys I take and stories I collect.",
    image: "/images/captain.jpeg",
    icon: MapPin,
  },
];

const drinkBrands = [
  {
    name: "Red Bull",
    category: "Energy Drink",
    image: "images/rb.jpeg",
    description: "Explore the Red Bull collection.",
    count: "5 varieties",
  },
  {
    name: "Monster",
    category: "Energy Drink",
    image: "images/mo.jpg",
    description: "Explore the Monster collection.",
    count: "3 varieties",
  },
  {
    name: "Coca-Cola",
    category: "Soft Drink",
    image: "images/co.webp",
    description: "Explore the Coca-Cola collection.",
    count: "1 variety",
  },
  {
    name: "Others",
    category: "Soft Drinks",
    image: "images/vi.jpeg",
    description: "Explore other drinks in the collection.",
    count: "3 varieties",
  },
];

const drinks = [
  { name: "Red Bull Cold Brew", brand: "Red Bull", category: "Energy Drink", image: "/images/drinks/R-Crew.jpeg", rating: "10/10", description: "The classic Red Bull energy drink." },
  { name: "Red Bull Mini THAI Edition", brand: "Red Bull", category: "Energy Drink", image: "/images/drinks/R-THAI.jpeg", rating: "9.5/10", description: "A sugar-free take on the classic." },
  { name: "Red Bull Pink Edition", brand: "Red Bull", category: "Energy Drink", image: "/images/drinks/R-Pink.jpeg", rating: "8.5/10", description: "A tropical-inspired Red Bull edition." },
  { name: "Red Bull Red Edition", brand: "Red Bull", category: "Energy Drink", image: "/images/drinks/R-Red.jpeg", rating: "7.5/10", description: "A tropical-inspired Red Bull edition." },
  { name: "Red Bull Green Edition", brand: "Red Bull", category: "Energy Drink", image: "/images/drinks/R-GREN.jpeg", rating: "9/10", description: "A tropical-inspired Red Bull edition." },
  { name: "Monster Ultra White ", brand: "Monster", category: "Energy Drink", image: "/images/drinks/M-White.jpeg", rating: "9.5/10", description: "The iconic Monster Energy original." },
  { name: "Monster Pipeline Punch", brand: "Monster", category: "Energy Drink", image: "/images/drinks/M-Pink.jpeg", rating: "9.5/10", description: "A refreshing zero-sugar Monster variant." },
  { name: "Monster Aussie Lemonade", brand: "Monster", category: "Energy Drink", image: "/images/drinks/M-ALEM.jpeg", rating: "9.9/10", description: "A bold mango-flavored Monster variant." },
  { name: "Diet coke", brand: "Coca-Cola", category: "Soft Drink", image: "/images/drinks/Coked.jpeg", rating: "9/10", description: "A timeless classic." },
  { name: "Vida Green Apple", brand: "Others", category: "Soft Drink", image: "/images/drinks/Vida.jpeg", rating: "8.5/10", description: "The classic Pepsi cola taste." },
  { name: "Cool cafe", brand: "Others", category: "Soft Drink", image: "/images/drinks/A-kafr.jpeg", rating: "9/10", description: "A bold, fizzy cola favourite." },
  { name: "Cool koko", brand: "Others", category: "Soft Drink", image: "/images/drinks/A-KOOL.jpeg", rating: "9/10", description: "A bold, fizzy cola favourite." },
];


const projects = [
  { name: "AI Resume Analyzer", description: "AI-powered resume analysis tool.", url: "https://github.com/sanjaysahoo99/AI-Resume-Analyzer" },
  { name: "AI Autocorrect Tool", description: "A Python-based intelligent text correction tool.", url: "https://github.com/sanjaysahoo99/AI-autocorrect-tool" },
  { name: "Low-Light Image Enhancement", description: "Enhancing images captured in low-light conditions.", url: "https://github.com/sanjaysahoo99/Low-Light-Image-Enhancement" },
  { name: "Smart Traffic Reporting", description: "A system for reporting public traffic issues.", url: "https://github.com/Saisuman55/smart-traffic-public-issue-reporting-system" },
  { name: "Captain's Treasure", description: "A personal interactive dashboard built with React.", url: "https://github.com/sanjaysahoo99/captains-treasure" }
];

const certificates = [
  { name: "Google AI Essentials", file: "ai-essentials.pdf", type: "pdf" },
  { name: "Google AI Governance", file: "ai-governance.pdf", type: "pdf" },
  { name: "Foundations of Cybersecurity", file: "cybersecurity.pdf", type: "pdf" },
  { name: "Basic SQL – HackerRank", file: "sql-basic.pdf", type: "pdf" },
  { name: "Graphs Programming Camp", file: "graphs-programming.pdf", type: "pdf" },
  { name: "Prompt Engineering & AI Agents", file: "prompt-engineering.png", type: "image" },
  { name: "Artificial Intelligence Internship – Pinnacle Labs", file: "ai-internship.pdf", type: "pdf" },
  { name: "Python DSA – Seeding Minds", file: "python-dsa.pdf", type: "pdf" },
  { name: "MERN Stack – Seeding Minds", file: "mern-stack.pdf", type: "pdf" },
  { name: "NISM Certification", file: "nism.pdf", type: "pdf" },
  { name: "AWS Educate", file: "aws.pdf", type: "pdf" },
  { name: "Software Engineering – JPMorgan Forage", file: "jpmorgan.pdf", type: "pdf" },
  { name: "Data Analysis – Deloitte Forage", file: "deloitte.pdf", type: "pdf" },
  { name: "QuizOff AI Quiz", file: "quizoff.pdf", type: "pdf" },
  { name: "Coursera Certificates Collection", file: "coursera-all.pdf", type: "pdf" }
];

function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [landingTab, setLandingTab] = useState("Home");
  const [active, setActive] = useState("Captain's Dashboard");
  const [showFitnessImage, setShowFitnessImage] = useState(false);
  const [selected, setSelected] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [search, setSearch] = useState("");

  // Each visible screen gets its own browser-history entry.
  const applyHistoryView = (state) => {
    const view = state?.view || "landing";
    const page = menu.some((item) => item.name === state?.page)
      ? state.page
      : "Captain's Dashboard";
    const brand = state?.brand || null;
    const drink = state?.drinkName
      ? drinks.find((item) => item.name === state.drinkName) || null
      : null;

    setShowLanding(view === "landing");
    setActive(page);
    setSelectedBrand(brand);
    setSelected(drink);
    setImagePreview(null);
    setMobileMenu(false);
  };

  const pushHistoryView = (state) => {
    const hash = state.view === "landing"
      ? ""
      : `#${encodeURIComponent(state.page)}${state.brand ? `/${encodeURIComponent(state.brand)}` : ""}${state.drinkName ? `/${encodeURIComponent(state.drinkName)}` : ""}`;
    window.history.pushState(
      state,
      "",
      `${window.location.pathname}${window.location.search}${hash}`
    );
    applyHistoryView(state);
  };

  useEffect(() => {
    const landingState = {
      view: "landing",
      page: "Captain's Dashboard",
      brand: null,
      drinkName: null,
    };

    // Refresh always starts at the Yacht landing page.
    window.history.replaceState(
      landingState,
      "",
      `${window.location.pathname}${window.location.search}`
    );

    const handlePopState = (event) => {
      applyHistoryView(event.state || landingState);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const enterDashboard = () => {
    pushHistoryView({
      view: "app",
      page: "Captain's Dashboard",
      brand: null,
      drinkName: null,
    });
  };

  const navigateTo = (page) => {
    if (!menu.some((item) => item.name === page)) return;
    pushHistoryView({
      view: "app",
      page,
      brand: null,
      drinkName: null,
    });
  };

  const openBrand = (brand) => {
    pushHistoryView({
      view: "app",
      page: "Treasure Collection",
      brand,
      drinkName: null,
    });
  };

  const openDrink = (drink) => {
    pushHistoryView({
      view: "app",
      page: "Treasure Collection",
      brand: drink.brand,
      drinkName: drink.name,
    });
  };

  const showAllBrands = () => {
    window.history.back();
  };

  const goBackToBrand = () => {
    window.history.back();
  };

  const isDashboard = active === "Captain's Dashboard";
  const isTreasure = active === "Treasure Collection";
  const isIdentity = active === "Captain's Identity";
  const isInstagram = active === "Social Port";
  const isFitness = active === "Fitness";
  const isTechDeck = active === "Developer's Cove";
  const [showTerminal, setShowTerminal] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const filteredCards = cards.filter(card =>
    card.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
    {showLanding ? (
      <section className="luxury-landing">
        <div className="landing-frame">
          <header className="landing-nav">
            <button className="landing-brand" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Captain's Treasure home">
              <Anchor size={38} strokeWidth={1.5} />
            </button>
            <nav className="landing-menu" aria-label="Main navigation">
              <button className={landingTab === "Home" ? "selected" : ""} onClick={() => setLandingTab("Home")}>Home</button>
              <button className={landingTab === "About" ? "selected" : ""} onClick={() => setLandingTab("About")}>About</button>
              <button onClick={enterDashboard}>Explore</button>
              <button className={landingTab === "Contact" ? "selected" : ""} onClick={() => setLandingTab("Contact")}>Contact</button>
            </nav>
            <button className="landing-login" onClick={enterDashboard}>Login</button>
          </header>

          <div className={`landing-copy landing-copy-${landingTab.toLowerCase()}`} key={landingTab}>
            {landingTab === "Home" && (
              <>
                <span className="landing-eyebrow">CAPTAIN'S TREASURE · PRIVATE LOGBOOK</span>
                <h1>Sail Beyond Limits</h1>
                <p>
                  Embark on a journey where creativity meets adventure. Explore my world of technology,
                  fitness, collections and memories. Discover the projects I build, the goals I chase,
                  and the moments that make every journey worth remembering.
                </p>
                <button className="landing-enter" onClick={enterDashboard}>
                  Explore the Captain <span></span>
                </button>
              </>
            )}
            {landingTab === "About" && (
              <>
                <span className="landing-eyebrow">THE STORY BEHIND THE CAPTAIN</span>
                <h1>Meet the Captain</h1>
                <p>
                I'm Sanjay Kumar Sahoo — someone who values ambition, curiosity, and the art of living well.

I enjoy discovering new places, staying active, appreciating good music, and finding inspiration in the little things. Whether it's pursuing personal goals, embracing new experiences, or creating lasting memories, I believe every journey has something meaningful to offer.

A life of purpose, a mind full of curiosity, and a horizon without limits.
                </p>
                <button className="landing-enter" onClick={enterDashboard}>
                  Explore My World <span>↗</span>
                </button>
              </>
            )}
            {landingTab === "Contact" && (
              <>
                <span className="landing-eyebrow">OPEN CHANNEL · CONNECT WITH THE CAPTAIN</span>
                <h1>Let's Connect</h1>
                <p>
                  Have a project, opportunity or idea to discuss? Connect with me through my
                  professional and developer profiles. I'd be happy to hear from you.
                </p>
                <div className="landing-contact-links">
                  <a href="https://www.linkedin.com/in/sanjay-kumar-sahoo-151san/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
                  <a href="https://github.com/sanjaysahoo99" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                  <a href="https://www.instagram.com/sanjay_fr_/" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
                </div>
              </>
            )}
          </div>

          <div className="landing-socials" aria-label="Social links">
            <a href="https://www.instagram.com/sanjay_fr_/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">◎</a>
            <a href="https://www.linkedin.com/in/sanjay-kumar-sahoo-151san/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a>
            <a href="https://github.com/sanjaysahoo99" target="_blank" rel="noopener noreferrer" aria-label="GitHub">⌘</a>
          </div>
          <div className="landing-bottom-note">A PERSONAL WORLD BY CAPTAIN SANJAY</div>
        </div>
      </section>
    ) : (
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
              onClick={() => navigateTo(name)}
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
      <main className={`main-content ${isDashboard ? "main-dashboard" : ""}`}>

        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMobileMenu(true)}>
            <Menu />
          </button>

          <div className="search-box">
            <Search size={19} />
            <input
              placeholder="Search the treasure... (e.g. Social port, Treasure collection, Captain's identity)"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            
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
                <span>🌤️ My Adventure Begins</span>
              </div>

              <div className="welcome-ship"><Ship size={110} /></div>
            </div>

            <div className="gallery-heading">
              <div>
                <small>DISCOVER YOUR WORLD</small>
                <h2>My Adventures</h2>
              </div>
              <span>{filteredCards.length} DESTINATIONS</span>
            </div>

            <div className="dashboard-options-list">
              {filteredCards.map((card, index) => {
                const Icon = card.icon;
                const openSection = () => {
                  navigateTo(card.name);
                  setSearch("");
                };

                return (
                  <div className="dashboard-option-row" key={card.name}>
                    {/* Left: image tile, kept close to the original destination-card size */}
                    <button
                      type="button"
                      className="dashboard-image-card"
                      style={{ backgroundImage: `url("${card.image}")` }}
                      onClick={openSection}
                      aria-label={`Open ${card.name}`}
                    >
                      <span className="card-badge"><Icon /></span>
                      <span className="dashboard-image-copy">
                        <small>{String(index + 1).padStart(2, "0")}</small>
                        <strong>{card.name}</strong>
                        <span>{card.desc}</span>
                      </span>
                      <span className="card-action-btn" aria-hidden="true"><ArrowRight /></span>
                    </button>

                    {/* Right: blurred glass panel with a short introduction */}
                    <div className="dashboard-info-card">
                      <span className="dashboard-info-icon"><Icon /></span>
                      <div className="dashboard-info-copy">
                        <small>DISCOVER THIS DESTINATION</small>
                        <h3>About {card.name}</h3>
                        <p>{card.desc}</p>
                      </div>
                      <button
                        type="button"
                        className="card-action-btn"
                        onClick={openSection}
                        aria-label={`Explore ${card.name}`}
                      >
                        <ArrowRight />
                      </button>
                    </div>
                  </div>
                );
              })}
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
            <h3>THE SHAWSHANK REDEMPTION & Pirates of the caribbean</h3>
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
          <div>⚡ <span>Developer</span></div>
          <div>🎧 <span>Music</span></div>
          <div>🥤 <span>Collection</span></div>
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
      <>
        <div className="drink-detail">
          <img
            src={selected.image}
            alt={selected.name}
            onClick={() => setImagePreview({ src: selected.image, alt: selected.name })}
            title="Click to view full image"
          />
          <div>
            <small>DRINK DETAILS</small>
            <h3>{selected.name}</h3>
            <p>{selected.description}</p>
            <p>Brand: {selected.brand}</p>
            <p>Category: {selected.category}</p>
            <div className="drink-rating">
              <Star fill="currentColor" /> {selected.rating}
            </div>
            <button className="gold-button" onClick={goBackToBrand}>
              ← Back to {selected.brand}
            </button>
          </div>
        </div>

        <section className="more-drinks-section">
          <div className="treasure-subheading">
            <div><small>EXPLORE THE COLLECTION</small><h2>More from {selected.brand}</h2></div>
          </div>
          <div className="more-drinks-list">
            {drinks.filter(drink => drink.brand === selected.brand && drink.name !== selected.name).map(drink => (
              <button className="more-drink-feature" key={drink.name} onClick={() => openDrink(drink)}>
                <img
                  src={drink.image}
                  alt={drink.name}
                  onClick={(event) => { event.stopPropagation(); setImagePreview({ src: drink.image, alt: drink.name }); }}
                  title="Click to view full image"
                />
                <span className="more-drink-feature-info">
                  <small>EXPLORE THIS VARIANT</small>
                  <strong>{drink.name}</strong>
                  <span>{drink.description}</span>
                  <span className="more-drink-feature-rating"><Star size={22} fill="currentColor" /> {drink.rating}</span>
                  <span className="more-drink-feature-action">View drink →</span>
                </span>
              </button>
            ))}
          </div>
        </section>
      </>
    ) : selectedBrand ? (
      <>
        <div className="treasure-subheading">
          <div><small>BRAND COLLECTION</small><h2>{selectedBrand}</h2></div>
          <button className="gold-button" onClick={showAllBrands}>← All brands</button>
        </div>
        <div className="card-grid drink-grid">
          {drinks.filter(drink => drink.brand === selectedBrand).map(drink => (
            <button className="destination-card" key={drink.name} onClick={() => openDrink(drink)}>
              <img
                src={drink.image}
                alt={drink.name}
                onClick={(event) => { event.stopPropagation(); setImagePreview({ src: drink.image, alt: drink.name }); }}
                title="Click to view full image"
              />
              <div className="card-shade" />
              <div className="card-content"><h3>{drink.name}</h3><p>{drink.category}</p></div>
              <span className="card-arrow">→</span>
            </button>
          ))}
        </div>
      </>
    ) : (
      <>
        <div className="treasure-subheading"><div><small>CAPTAIN'S COLLECTION</small><h2>Choose a Brand</h2></div></div>
        <div className="card-grid drink-grid">
          {drinkBrands.map(brand => (
            <button className="destination-card" key={brand.name} onClick={() => openBrand(brand.name)}>
              <img src={brand.image} alt={brand.name} />
              <div className="card-shade" />
              <div className="card-content"><h3>{brand.name}</h3><p>{brand.count} · {brand.category}</p></div>
              <span className="card-arrow">→</span>
            </button>
          ))}
        </div>
      </>
    )

  ) : isInstagram ? (

<div className="instagram-page">

  {/* INSTAGRAM SECTION */}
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

  {/* LINKEDIN SECTION */}
  <div className="instagram-profile social-profile">
    <img
      src="/images/ln.png"
      alt="My LinkedIn Profile"
      className="instagram-image"
    />

    <div className="instagram-info">
      <span>💼 MY PROFESSIONAL WORLD</span>
      <h2>Connect With Me</h2>
      <p>
        Explore my professional journey, skills,
        achievements and career updates.
      </p>

      <a
        href="https://www.linkedin.com/in/sanjay-kumar-sahoo-151san/"
        target="_blank"
        rel="noopener noreferrer"
        className="instagram-button"
      >
        💼 Visit My LinkedIn ↗
      </a>
    </div>
  </div>

  {/* EMAIL SECTION */}
  <div className="instagram-profile social-profile">
    <img
  src="/images/em.png"
  alt="My Email"
  className="instagram-image"
/>

    <div className="instagram-info">
      <span>📧 LET'S CONNECT</span>
      <h2>Drop Me a Message</h2>
      <p>
        Have an idea, opportunity or just want to say hello?
        My inbox is open.
      </p>

      <a
        href="mailto:sanjayspace@hotmail.com"
        className="instagram-button"
      >
        📧 Send Me an Email ↗
      </a>
    </div>
  </div>

  {/* GAMING SECTION */}
  <div className="instagram-profile social-profile">
    <img
  src="/images/ff.jpeg"
  alt="My Gaming id"
  className="instagram-image"
/>

    <div className="instagram-info">
      <span>🎮 BEYOND THE REAL WORLD</span>
      <h2>Enter My Gaming World</h2>
      <p>
        Gaming, competition, adventures and unforgettable moments.
      </p>

      <a
        href="images/ff.jpeg"
        target="_blank"
        rel="noopener noreferrer"
        className="instagram-button"
      >
        🎮 Explore Gaming ↗
      </a>
    </div>
  </div>

  {/* GITHUB SECTION */}
  <div className="instagram-profile social-profile">
    <img
      src="/images/gh.png"
      alt="My GitHub Profile"
      className="instagram-image"
    />

    <div className="instagram-info">
      <span>💻 MY DEVELOPER WORLD</span>
      <h2>Building With Code</h2>
      <p>
        Explore my projects, experiments, repositories
        and coding journey.
      </p>

      <a
        href="https://github.com/sanjaysahoo99"
        target="_blank"
        rel="noopener noreferrer"
        className="instagram-button"
      >
        💻 Visit My GitHub ↗
      </a>
    </div>
  </div>

</div>

  ) : isFitness ? (

    <div className="fitness-page">

      {/* FITNESS HERO */}
      <div className="fitness-hero">
        <div>
          <span>💪 THE CAPTAIN'S TRAINING GROUND</span>
          <h1>FITNESS <strong>ISLAND</strong></h1>
          <p>Discipline today. Strength tomorrow. Progress forever.</p>
        </div>
        <div className="fitness-hero-icon">🏋️</div>
      </div>

      {/* ABOUT MY JOURNEY */}
     {/* ABOUT MY JOURNEY */}
<div className="fitness-about">
  <div className="fitness-section">
    <span className="fitness-label">MY FITNESS STORY</span>
    <h2>About My Journey</h2>
    <p>
  Fitness is more than just lifting weights. It's about
  discipline, consistency and becoming a stronger version
  of myself. My fitness journey started at
  <strong className="gym-name"> Step Up Gym</strong>,
  where I trained for almost three years. Now, I'm
  continuing my journey at
  <strong className="gym-name"> Railway Gym</strong>,
  pushing myself through regular gym sessions, cardio
  and new challenges. Every step takes me closer to
  my fitness goals.
    </p>
  </div>

 <img
  src="/images/Fitness.jpeg"
  alt="My Fitness Journey"
  className="fitness-about-image"
  onClick={() => setShowFitnessImage(true)}
/>

{showFitnessImage && (
  <div
    className="fitness-image-overlay"
    onClick={() => setShowFitnessImage(false)}
  >
    <button
      className="fitness-image-close"
      onClick={() => setShowFitnessImage(false)}
    >
      ×
    </button>

    <img
      src="/images/Fitness.jpeg"
      alt="Full Fitness Image"
      onClick={(e) => e.stopPropagation()}
    />
  </div>
)}
</div>

      {/* WORKOUT SPLIT */}
      <div className="fitness-section">
        <span className="fitness-label">WEEKLY TRAINING PLAN</span>
        <h2>My Workout Split</h2>

        <div className="workout-grid">
          {[
            ["MON", "Chest & Triceps", "🏋️"],
            ["TUE", "Back & Biceps", "💪"],
            ["WED", "Shoulders & Forearms", "🔥"],
            ["THU", "Chest & Triceps", "🦵"],
            ["FRI", "Back & Biceps", "⚡"],
            ["SAT", "Shoulders & Legs", "🏃"],
            ["SUN", "Rest & Recovery", "🌿"]
          ].map(([day, workout, icon]) => (
            <div className="workout-card" key={day}>
              <span>{icon}</span>
              <small>{day}</small>
              <h3>{workout}</h3>
            </div>
          ))}
        </div>
      </div>

      {/* FITNESS GOALS */}
      <div className="fitness-section">
        <span className="fitness-label">THE MISSION</span>
        <h2>Fitness Goals</h2>

        <div className="fitness-goals">
          <div>💪 Build a lean and muscular physique</div>
          <div>🔥 Improve strength and endurance</div>
          <div>🏃 Stay consistent with cardio</div>
          <div>⚡ Maintain discipline and consistency</div>
        </div>
      </div>

      {/* NUTRITION */}
      <div className="fitness-section">
        <span className="fitness-label">FUEL YOUR BODY</span>
        <h2>Nutrition & Supplements</h2>

        <div className="nutrition-grid">
          <div>🥚 <h3>Protein</h3><p>Muscle recovery</p></div>
          <div>🥛 <h3>Whey Protein</h3><p>Daily protein support</p></div>
          <div>⚡ <h3>Creatine</h3><p>Strength training support</p></div>
          <div>💧 <h3>Hydration</h3><p>Stay hydrated</p></div>
        </div>
      </div>

      {/* CARDIO */}
      <div className="fitness-section cardio-card">
        <span className="fitness-label">KEEP MOVING</span>
        <h2>Cardio Zone 🏃</h2>
        <p>
          Walking, treadmill sessions and cardio workouts.
          Every step counts towards a healthier lifestyle.
        </p>
         <img
    src="/images/insidegym.jpeg"
    alt="My Gym"
    className="gym-memory-image"
    onClick={() =>
      setImagePreview({ src: "/images/gym.jpeg", alt: "My Gym" })
    }
    title="Click to view full image"
  />
      </div>

      <div className="fitness-quote">
        "Your only competition is who you were yesterday."
        <span>— Captain Sanjay</span>
      </div>

    </div>

  ) : isTechDeck ? (

    <div className="tech-page">
      <div className="tech-hero">
        <div>
          <span>⚓ THE CAPTAIN'S DIGITAL WORLD</span>
          <h1>WELCOME TO <strong>TECH DECK</strong></h1>
          <p>Building, coding and creating beyond boundaries.</p>
        </div>
        <div className="tech-hero-icon">💻</div>
      </div>

      <div className="tech-section">
        <span className="tech-label">MY ARSENAL</span>
        <h2>Technical Skills</h2>
        <div className="tech-skills-grid">
          {[
            ["🐍", "Python"],
            ["☕", "Java"],
            ["💻", "C Programming"],
            ["🌐", "HTML & CSS"],
            ["⚡", "JavaScript"],
            ["⚛️", "React"],
            ["🗄️", "SQL & MySQL"],
            ["🍃", "MongoDB"],
            ["🔧", "Git & GitHub"],
            ["🤖", "AI & Machine Learning"],
            ["📊", "NumPy & Pandas"],
            ["🔥", "Flask"]
          ].map(([icon, skill]) => (
            <div className="tech-skill-card" key={skill}>
              <span>{icon}</span>
              <h3>{skill}</h3>
            </div>
          ))}
        </div>
      </div>

      <div className="tech-section">
        <span className="tech-label">MY CREATIONS</span>
        <h2>Project Dock</h2>
        <div className="tech-project-grid">
          {projects.map((project) => (
            <a
              className="tech-project-card tech-project-link"
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.name} GitHub repository`}
            >
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <small>⚓ VIEW GITHUB REPOSITORY ↗</small>
            </a>
          ))}
        </div>
      </div>

      <div className="tech-section">
        <span className="tech-label">MY ACHIEVEMENTS</span>
        <h2>Certifications</h2>
        <p className="tech-cert-hint">Select a certificate to view the original document.</p>
        <div className="tech-cert-grid">
          {certificates.map((certificate) => (
            <button
              type="button"
              className="tech-cert-card"
              key={certificate.file}
              onClick={() => setSelectedCertificate(certificate)}
            >
              <span className="tech-cert-icon">🏅</span>
              <span>{certificate.name}</span>
              <small>CLICK TO VIEW ↗</small>
            </button>
          ))}
        </div>

        {selectedCertificate && (
          <div className="certificate-modal" onClick={() => setSelectedCertificate(null)}>
            <div className="certificate-modal-content" onClick={(event) => event.stopPropagation()}>
              <div className="certificate-modal-header">
                <h3>{selectedCertificate.name}</h3>
                <button type="button" onClick={() => setSelectedCertificate(null)} aria-label="Close certificate">×</button>
              </div>
              {selectedCertificate.type === "image" ? (
                <img
                  className="certificate-preview-image"
                  src={`/certificates/${selectedCertificate.file}`}
                  alt={selectedCertificate.name}
                />
              ) : (
                <iframe
                  className="certificate-preview-frame"
                  src={`/certificates/${selectedCertificate.file}`}
                  title={selectedCertificate.name}
                />
              )}
              <a
                className="certificate-open-link"
                href={`/certificates/${selectedCertificate.file}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open certificate in new tab ↗
              </a>
            </div>
          </div>
        )}
      </div>

      <div className="tech-section">
        <span className="tech-label">CONNECT WITH THE CAPTAIN</span>
        <h2>Developer Links</h2>
        <div className="developer-links">
          <a href="https://github.com/sanjaysahoo99" target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
        </div>
      </div>

      <div className="tech-terminal-section">
        <div>
          <span>⚡ INTERACTIVE EXPERIENCE</span>
          <h2>Captain's Terminal</h2>
          <p>Explore a simulated developer terminal.</p>
        </div>
        <button onClick={() => setShowTerminal(!showTerminal)}>
          {showTerminal ? "Close Terminal" : "Launch Terminal"}
        </button>
      </div>

      {showTerminal && (
        <div className="terminal-box">
          <div className="terminal-top">
            <span>CAPTAIN@TECH-DECK</span>
            <span>● ● ●</span>
          </div>
          <p><span>captain@treasure:~$</span> whoami</p>
          <h3>I'm Sanjay Kumar Sahoo — Developer & Explorer.</h3>
          <p><span>captain@treasure:~$</span> skills</p>
          <h3>Python | Java | React | SQL | AI</h3>
          <p><span>captain@treasure:~$</span> status</p>
          <h3>Always learning. Always building. ⚓</h3>
        </div>
      )}
    </div>

  ) : (

    <div className="coming-soon">
      <div>⚓</div>
      <h3>This island awaits exploration.</h3>
      <p>We'll add your personal collection here next.</p>
      <button
        className="gold-button"
        onClick={() => navigateTo("Captain's Dashboard")}
      >
        Return to Dashboard
      </button>
    </div>

  )}

</section>
        )}

        <footer>✦ CRAFTED FOR THE CAPTAIN ✦ SAIL BEYOND THE ORDINARY</footer>
      </main>
      {imagePreview && (
        <div className="drink-image-lightbox" role="dialog" aria-modal="true" aria-label={`${imagePreview.alt} full-size image`} onClick={() => setImagePreview(null)}>
          <button className="drink-image-lightbox-close" type="button" aria-label="Close image" onClick={() => setImagePreview(null)}>×</button>
          <img src={imagePreview.src} alt={imagePreview.alt} onClick={(event) => event.stopPropagation()} />
        </div>
      )}
    </div>
    )}
    </>
  );
}

export default App;