import { useEffect, useRef, useState } from 'react';

const LOGO_URL =
  'https://plus.unsplash.com/premium_photo-1669075652043-d816f16fe5e7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D';

const IMAGES = [
  'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  'https://plus.unsplash.com/premium_photo-1661964071015-d97428970584?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  'https://plus.unsplash.com/premium_photo-1675745329954-9639d3b74bbf?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  'https://plus.unsplash.com/premium_photo-1687960116497-0dc41e1808a2?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  'https://media.istockphoto.com/id/844402326/photo/uganda.webp?a=1&b=1&s=612x612&w=0&k=20&c=4YKT86W-THMQXjh6quP4SszymA_0d8qHI1N3tGlQ3z0=',
  'https://media.istockphoto.com/id/2211133268/photo/outdoor-seating-area-with-woven-chairs-on-balcony-at-sunset-in-uganda.webp?a=1&b=1&s=612x612&w=0&k=20&c=WOZUg1gsw9hLHnRQyw_mUuLFEA5J04eOSdBGk1xUpRo=',
  'https://images.unsplash.com/photo-1658218635253-64728f6234be?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  'https://media.istockphoto.com/id/176025916/photo/hotel-room.webp?a=1&b=1&s=612x612&w=0&k=20&c=VtxZSU_0jDnP-TNoihzG_wdL_PrOXjUilaBWILyg7B0=',
  'https://media.istockphoto.com/id/174618765/photo/pool-area-in-nairobi-hotel.webp?a=1&b=1&s=612x612&w=0&k=20&c=KyiyXV_AcIuu2UbAwMlXF6I51JGYtlE-cw8O4DXPntw=',
];

const ROOMS = [
  {
    id: 'nile-deluxe',
    name: 'Nile Breeze Deluxe',
    category: 'Deluxe',
    rateUgx: 320000,
    guests: '2 Guests',
    size: '42 m²',
    image: IMAGES[0],
    perks: ['King bed', 'Private balcony', 'Breakfast included'],
  },
  {
    id: 'garden-suite',
    name: 'Maxilus Garden Suite',
    category: 'Suite',
    rateUgx: 540000,
    guests: '3 Guests',
    size: '68 m²',
    image: IMAGES[1],
    perks: ['Lounge area', 'Rainfall shower', 'Airport pickup option'],
  },
  {
    id: 'sunset-villa',
    name: 'Sunset Terrace Villa',
    category: 'Villa',
    rateUgx: 890000,
    guests: '4 Guests',
    size: '115 m²',
    image: IMAGES[5],
    perks: ['Sunset deck', 'Butler service', 'Complimentary spa pass'],
  },
  {
    id: 'executive-twin',
    name: 'Executive Poolside Room',
    category: 'Deluxe',
    rateUgx: 380000,
    guests: '2 Guests',
    size: '46 m²',
    image: IMAGES[8],
    perks: ['Pool access', 'Work desk', 'High-speed fiber'],
  },
];

const ADDONS = [
  { id: 'breakfast', label: 'Daily Breakfast & Coffee', priceUgx: 45000 },
  { id: 'transfer', label: 'Entebbe / Jinja Chauffeur Transfer', priceUgx: 180000 },
  { id: 'boat', label: 'Nile Sunset Boat Cruise', priceUgx: 120000 },
];

const PAGES = ['Home', 'Rooms', 'Experiences', 'Booking', 'Contact'];

const formatUgx = (amount) => `UGX ${Math.round(amount).toLocaleString('en-UG')}`;

const CONTACT_ENDPOINT = 'https://formsubmit.co/ajax/princeduse2001@gmail.com';
const HOTEL_PHONE = '+256 757 901 273';
const HOTEL_EMAIL = 'princeduse2001@gmail.com';

export default function App() {
  const [page, setPage] = useState('Home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [roomFilter, setRoomFilter] = useState('All');
  const [selectedRoom, setSelectedRoom] = useState(ROOMS[0]);
  const [nights, setNights] = useState(2);
  const [roomsCount, setRoomsCount] = useState(1);
  const [selectedAddons, setSelectedAddons] = useState(['breakfast']);
  const [bookingDone, setBookingDone] = useState(false);

  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    topic: 'Room Reservation',
    message: '',
  });
  const [contactStatus, setContactStatus] = useState({ state: 'idle', text: '' });

  const heroTrackRef = useRef(null);
  const galleryTrackRef = useRef(null);

  useEffect(() => {
    let rafId = 0;

    const updateScrollSlides = () => {
      const isMobile = window.innerWidth <= 760;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      if (heroTrackRef.current) {
        const shift = (progress - 0.15) * (isMobile ? 120 : 260);
        heroTrackRef.current.style.transform = `translate3d(${-shift}px, 0, 0)`;
      }

      if (galleryTrackRef.current) {
        const rect = galleryTrackRef.current.getBoundingClientRect();
        const viewRatio = Math.min(
          1,
          Math.max(0, (window.innerHeight - rect.top) / (window.innerHeight + rect.height))
        );
        const shift = (viewRatio - 0.5) * (isMobile ? 150 : 320);
        galleryTrackRef.current.style.transform = `translate3d(${-shift}px, 0, 0)`;
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScrollSlides);
    };

    updateScrollSlides();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateScrollSlides, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateScrollSlides);
    };
  }, [page]);

  const goToPage = (target) => {
    setPage(target);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addonsTotal = selectedAddons.reduce((sum, id) => {
    const found = ADDONS.find((a) => a.id === id);
    return sum + (found ? found.priceUgx : 0);
  }, 0);

  const subtotalUgx = selectedRoom.rateUgx * nights * roomsCount + addonsTotal;
  const taxUgx = subtotalUgx * 0.18;
  const grandTotalUgx = subtotalUgx + taxUgx;

  const filteredRooms =
    roomFilter === 'All' ? ROOMS : ROOMS.filter((r) => r.category === roomFilter);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactStatus({ state: 'sending', text: 'Sending your message...' });

    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...contactForm,
          _subject: `Maxilus Hotel Inquiry: ${contactForm.topic}`,
        }),
      });

      if (!res.ok) throw new Error('Request failed');

      setContactStatus({
        state: 'sent',
        text: 'Message delivered. Our front desk will reply shortly.',
      });
      setContactForm({
        name: '',
        email: '',
        phone: '',
        topic: 'Room Reservation',
        message: '',
      });
    } catch {
      const subject = encodeURIComponent(`Maxilus Hotel Inquiry: ${contactForm.topic}`);
      const body = encodeURIComponent(
        `Name: ${contactForm.name}\nPhone: ${contactForm.phone}\nEmail: ${contactForm.email}\n\n${contactForm.message}`
      );
      window.location.href = `mailto:${HOTEL_EMAIL}?subject=${subject}&body=${body}`;
      setContactStatus({
        state: 'fallback',
        text: 'Opened your mail app as a direct backup so your message still goes through.',
      });
    }
  };

  return (
    <div className="site">
      <header className="topbar">
        <button className="brand" onClick={() => goToPage('Home')}>
          <img src={LOGO_URL} alt="Maxilus Hotel logo" className="brand-logo" />
          <span className="brand-text">
            <strong>MAXILUS</strong>
            <small>Jinja · Nile Sanctuary</small>
          </span>
        </button>

        <nav className={`nav ${menuOpen ? 'open' : ''}`}>
          {PAGES.map((tab) => (
            <button
              key={tab}
              className={`nav-btn ${page === tab ? 'active' : ''}`}
              onClick={() => goToPage(tab)}
            >
              {tab}
            </button>
          ))}
        </nav>

        <div className="topbar-actions">
          <button
            className="btn btn-forest"
            onClick={() => {
              setBookingDone(false);
              goToPage('Booking');
            }}
          >
            Book Stay
          </button>
          <button
            className="menu-toggle"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </header>

      {(page === 'Home' || page === 'Rooms') && (
        <section className="hero">
          <div className="hero-copy">
            <span className="kicker">Jinja, Uganda · Riverfront Retreat</span>
            <h1>Calm Mornings by the Nile, Crafted for Maxilus.</h1>
            <p>
              Sunlit suites, botanical courtyards, and clear UGX rates with zero hidden surprises.
            </p>
            <div className="hero-actions">
              <button className="btn btn-forest" onClick={() => goToPage('Booking')}>
                Reserve a Room
              </button>
              <button className="btn btn-outline" onClick={() => goToPage('Rooms')}>
                Compare Rates
              </button>
            </div>
          </div>

          <div className="scroll-stage" aria-label="Scroll-driven hotel gallery">
            <div className="scroll-track" ref={heroTrackRef}>
              {[...IMAGES.slice(0, 5), ...IMAGES.slice(0, 5)].map((src, idx) => (
                <figure className="slide-tile" key={`${src}-${idx}`}>
                  <img src={src} alt={`Maxilus Hotel view ${idx + 1}`} loading="lazy" />
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {page === 'Home' && (
        <main className="page-wrap">
          <section className="block">
            <div className="block-head">
              <div>
                <span className="kicker">Featured Stays</span>
                <h2>Signature Rooms</h2>
              </div>
              <button className="btn btn-outline" onClick={() => goToPage('Rooms')}>
                View All Rooms
              </button>
            </div>

            <div className="room-grid">
              {ROOMS.slice(0, 3).map((room) => (
                <article className="room-card" key={room.id}>
                  <div className="thumb">
                    <img src={room.image} alt={room.name} loading="lazy" />
                  </div>
                  <div className="room-body">
                    <span className="tag">{room.category}</span>
                    <h3>{room.name}</h3>
                    <p className="meta">
                      {room.guests} · {room.size}
                    </p>
                    <div className="price-row">
                      <strong>{formatUgx(room.rateUgx)}</strong>
                      <span>/ night</span>
                    </div>
                    <button
                      className="btn btn-forest full"
                      onClick={() => {
                        setSelectedRoom(room);
                        setBookingDone(false);
                        goToPage('Booking');
                      }}
                    >
                      Select &amp; Book
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="block">
            <div className="block-head">
              <div>
                <span className="kicker">Motion Gallery</span>
                <h2>Scroll Across Courtyards &amp; Suites</h2>
              </div>
            </div>
            <div className="scroll-stage wide">
              <div className="scroll-track" ref={galleryTrackRef}>
                {[...IMAGES, ...IMAGES.slice(0, 3)].map((src, idx) => (
                  <figure className="slide-tile wide" key={`gal-${idx}`}>
                    <img src={src} alt={`Maxilus gallery ${idx + 1}`} loading="lazy" />
                  </figure>
                ))}
              </div>
            </div>
          </section>
        </main>
      )}

      {page === 'Rooms' && (
        <main className="page-wrap">
          <div className="block-head">
            <div>
              <span className="kicker">Accommodation</span>
              <h2>Rooms &amp; Suites (UGX)</h2>
            </div>
            <div className="filters">
              {['All', 'Deluxe', 'Suite', 'Villa'].map((cat) => (
                <button
                  key={cat}
                  className={`chip ${roomFilter === cat ? 'active' : ''}`}
                  onClick={() => setRoomFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="room-grid">
            {filteredRooms.map((room) => (
              <article className="room-card" key={room.id}>
                <div className="thumb">
                  <img src={room.image} alt={room.name} loading="lazy" />
                </div>
                <div className="room-body">
                  <span className="tag">{room.category}</span>
                  <h3>{room.name}</h3>
                  <p className="meta">
                    {room.guests} · {room.size}
                  </p>
                  <ul className="perks">
                    {room.perks.map((perk) => (
                      <li key={perk}>{perk}</li>
                    ))}
                  </ul>
                  <div className="price-row">
                    <strong>{formatUgx(room.rateUgx)}</strong>
                    <span>/ night</span>
                  </div>
                  <button
                    className="btn btn-forest full"
                    onClick={() => {
                      setSelectedRoom(room);
                      setBookingDone(false);
                      goToPage('Booking');
                    }}
                  >
                    Book This Room
                  </button>
                </div>
              </article>
            ))}
          </div>
        </main>
      )}

      {page === 'Experiences' && (
        <main className="page-wrap">
          <div className="block-head">
            <div>
              <span className="kicker">Leisure &amp; Dining</span>
              <h2>Maxilus Experiences</h2>
            </div>
          </div>

          <div className="exp-grid">
            <div className="exp-card">
              <img src={IMAGES[5]} alt="Sunset terrace dining" />
              <div>
                <h3>Sunset Terrace Lounge</h3>
                <p>
                  Woven seating, evening breezes, and freshly grilled Ugandan dishes overlooking the
                  horizon.
                </p>
              </div>
            </div>
            <div className="exp-card">
              <img src={IMAGES[8]} alt="Poolside relaxation" />
              <div>
                <h3>Poolside Sanctuary</h3>
                <p>
                  Quiet lap lanes, shaded cabanas, and all-day refreshments for guests and day
                  visitors.
                </p>
              </div>
            </div>
            <div className="exp-card">
              <img src={IMAGES[4]} alt="Local excursions" />
              <div>
                <h3>River &amp; Heritage Tours</h3>
                <p>
                  Curated boat rides, cultural stops, and private transfers arranged directly at
                  concierge.
                </p>
              </div>
            </div>
          </div>
        </main>
      )}

      {page === 'Booking' && (
        <main className="page-wrap">
          <div className="block-head">
            <div>
              <span className="kicker">Instant Estimate</span>
              <h2>Reserve Your Stay</h2>
            </div>
          </div>

          <div className="booking-layout">
            <div className="panel">
              <label className="field">
                <span>Room Type</span>
                <select
                  value={selectedRoom.id}
                  onChange={(e) => {
                    const found = ROOMS.find((r) => r.id === e.target.value);
                    if (found) setSelectedRoom(found);
                  }}
                >
                  {ROOMS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} — {formatUgx(r.rateUgx)}/night
                    </option>
                  ))}
                </select>
              </label>

              <div className="two-col">
                <label className="field">
                  <span>Nights ({nights})</span>
                  <input
                    type="range"
                    min="1"
                    max="14"
                    value={nights}
                    onChange={(e) => setNights(Number(e.target.value))}
                  />
                </label>
                <label className="field">
                  <span>Rooms ({roomsCount})</span>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={roomsCount}
                    onChange={(e) => setRoomsCount(Number(e.target.value))}
                  />
                </label>
              </div>

              <div className="field">
                <span>Optional Add-Ons</span>
                <div className="addons">
                  {ADDONS.map((addon) => (
                    <label className="addon-item" key={addon.id}>
                      <input
                        type="checkbox"
                        checked={selectedAddons.includes(addon.id)}
                        onChange={() => toggleAddon(addon.id)}
                      />
                      <span>{addon.label}</span>
                      <strong>{formatUgx(addon.priceUgx)}</strong>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="panel summary">
              <h3>Stay Summary</h3>
              <div className="summary-line">
                <span>
                  {selectedRoom.name} × {nights}n × {roomsCount}r
                </span>
                <strong>{formatUgx(selectedRoom.rateUgx * nights * roomsCount)}</strong>
              </div>
              <div className="summary-line">
                <span>Add-ons</span>
                <strong>{formatUgx(addonsTotal)}</strong>
              </div>
              <div className="summary-line">
                <span>VAT (18%)</span>
                <strong>{formatUgx(taxUgx)}</strong>
              </div>
              <div className="summary-line total">
                <span>Total Estimate</span>
                <strong>{formatUgx(grandTotalUgx)}</strong>
              </div>

              {bookingDone ? (
                <div className="notice ok">
                  Reservation request logged for <strong>{selectedRoom.name}</strong>. Use the
                  Contact page to confirm dates with our desk.
                </div>
              ) : (
                <button className="btn btn-forest full" onClick={() => setBookingDone(true)}>
                  Confirm Stay Estimate
                </button>
              )}
            </div>
          </div>
        </main>
      )}

      {page === 'Contact' && (
        <main className="page-wrap">
          <div className="block-head">
            <div>
              <span className="kicker">24/7 Front Desk</span>
              <h2>Contact Maxilus Hotel</h2>
            </div>
          </div>

          <div className="contact-layout">
            <form className="panel" onSubmit={handleContactSubmit}>
              <div className="two-col">
                <label className="field">
                  <span>Full Name</span>
                  <input
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    placeholder="Your full name"
                  />
                </label>
                <label className="field">
                  <span>Phone / WhatsApp</span>
                  <input
                    required
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                    placeholder="+256 757 901 273"
                  />
                </label>
              </div>

              <div className="two-col">
                <label className="field">
                  <span>Email</span>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="you@example.com"
                  />
                </label>
                <label className="field">
                  <span>Topic</span>
                  <select
                    value={contactForm.topic}
                    onChange={(e) => setContactForm({ ...contactForm, topic: e.target.value })}
                  >
                    <option>Room Reservation</option>
                    <option>Group / Event Booking</option>
                    <option>Airport Transfer</option>
                    <option>General Inquiry</option>
                  </select>
                </label>
              </div>

              <label className="field">
                <span>Message</span>
                <textarea
                  rows="4"
                  required
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="Arrival date, guest count, or questions..."
                />
              </label>

              <button
                type="submit"
                className="btn btn-forest full"
                disabled={contactStatus.state === 'sending'}
              >
                {contactStatus.state === 'sending' ? 'Sending...' : 'Send Message'}
              </button>

              {contactStatus.text && (
                <p className={`notice ${contactStatus.state === 'sent' ? 'ok' : ''}`}>
                  {contactStatus.text}
                </p>
              )}
            </form>

            <aside className="panel direct-box">
              <h3>Direct Channels</h3>
              <p>
                <strong>Phone:</strong>{' '}
                <a href={`tel:${HOTEL_PHONE.replace(/\s+/g, '')}`}>{HOTEL_PHONE}</a>
              </p>
              <p>
                <strong>Email:</strong> <a href={`mailto:${HOTEL_EMAIL}`}>{HOTEL_EMAIL}</a>
              </p>
              <p>
                <strong>WhatsApp Desk:</strong>{' '}
                <a
                  href="https://wa.me/256757901273?text=Hello%20Maxilus%20Hotel%2C%20I%20would%20like%20to%20inquire%20about%20a%20stay."
                  target="_blank"
                  rel="noreferrer"
                >
                  Chat on WhatsApp
                </a>
              </p>
            </aside>
          </div>
        </main>
      )}

      <footer className="footer">
        <div className="footer-brand">
          <img src={LOGO_URL} alt="Maxilus Hotel logo" className="brand-logo sm" />
          <span>
            <strong>Maxilus Hotel</strong> · Jinja, Uganda ·{' '}
            <a href={`mailto:${HOTEL_EMAIL}`}>{HOTEL_EMAIL}</a>
          </span>
        </div>
        <div className="footer-links">
          {PAGES.map((tab) => (
            <button key={tab} onClick={() => goToPage(tab)}>
              {tab}
            </button>
          ))}
        </div>
      </footer>
    </div>
  );
}
