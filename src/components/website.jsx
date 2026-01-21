import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Calendar,
  Clock,
} from "lucide-react";
import "./style.css";

const FinbytesWebsite = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [flashNewsIndex, setFlashNewsIndex] = useState(0);
  const [largeAdIndex, setLargeAdIndex] = useState(0);
  const [finbytesIndex, setFinbytesIndex] = useState(0);
  const [videoIndex, setVideoIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const flashTimer = setInterval(() => {
      setFlashNewsIndex((prev) => (prev + 1) % finbytesOfDay.length);
    }, 4000);
    return () => clearInterval(flashTimer);
  }, []);

  useEffect(() => {
    const adTimer = setInterval(() => {
      setLargeAdIndex((prev) => (prev + 1) % largeAds.length);
    }, 5000);
    return () => clearInterval(adTimer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const largeAds = [
    { title: "Advertisement 1", content: "Premium Financial Services" },
    { title: "Advertisement 2", content: "Investment Opportunities" },
    { title: "Advertisement 3", content: "Business Solutions" },
    { title: "Advertisement 4", content: "Market Analysis Tools" },
    { title: "Advertisement 5", content: "Expert Consulting" },
  ];

  const finbytesOfDay = [
    {
      date: "January 21, 2026",
      title: "Digital Banking Revolution: India's FinTech Boom",
    },
    {
      date: "January 20, 2026",
      title: "Market Analysis: Tech Stocks Surge Amid AI Innovations",
    },
    {
      date: "January 19, 2026",
      title: "Startup Success: How Indian Companies Are Going Global",
    },
    {
      date: "January 18, 2026",
      title: "Economic Outlook: GDP Growth Projections for 2026",
    },
    {
      date: "January 17, 2026",
      title: "Banking Sector Updates: New RBI Guidelines",
    },
  ];

  const topStories = [
    {
      title: "Economic Growth Accelerates in New Quarter",
      category: "Economy",
    },
    { title: "Major Banking Reforms Announced", category: "Banking & Finance" },
    {
      title: "Startup Ecosystem Thrives with Record Funding",
      category: "Startups",
    },
    { title: "Tax Simplification Measures Rolled Out", category: "Taxation" },
  ];

  const spotlightStories = [
    {
      title: "Interview: Leading CEOs on Future of Business",
      category: "Opinion",
    },
    {
      title: "Analysis: Impact of Global Markets on India",
      category: "Markets",
    },
    { title: "Special Report: Technology Transformation", category: "Tech" },
  ];

  const videos = [
    { title: "Market Wrap: Daily Analysis", views: "12K" },
    { title: "Expert Talk: Investment Strategies", views: "8.5K" },
    { title: "Startup Stories: Success Journeys", views: "15K" },
  ];

  const articles = {
    modiG7: {
      id: "modiG7",
      category: "THE BREAKDOWN",
      author: "Rohan Dutta",
      date: "January 21, 2026",
      title:
        "Rebuilding Bridges: How Modi's G7 Visit Reopened India-Canada Economic Dialogue",
      image:
        "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=1200&h=600&fit=crop",
      content: `Prime Minister Narendra Modi's recent visit to the G7 summit marked a significant turning point in India-Canada relations, particularly in the economic sphere. After months of diplomatic tension, this high-level engagement has paved the way for renewed dialogue and cooperation between the two nations.

The meeting between PM Modi and Canadian Prime Minister brought fresh momentum to bilateral trade discussions. Both leaders acknowledged the importance of economic partnership in an increasingly interconnected global economy. Key sectors identified for collaboration include technology, renewable energy, and education.

Trade ministers from both nations have been tasked with developing a comprehensive framework to enhance bilateral trade, which currently stands at $8 billion annually. The goal is to double this figure within the next five years through strategic partnerships and reduced trade barriers.

The breakthrough came after extensive behind-the-scenes negotiations by diplomatic teams. Foreign policy experts suggest that this rapprochement could serve as a model for resolving other international disputes through dialogue and mutual economic interests.

Investment commitments worth $2 billion were announced during the visit, focusing on clean energy projects and digital infrastructure. This marks one of the largest bilateral investment packages between the two countries in recent years.

The visit has been widely welcomed by business communities in both nations, with industry leaders expressing optimism about future opportunities. The Canada-India Business Council has already scheduled a major trade delegation for next quarter to capitalize on this renewed momentum.`,
    },
    editorial: {
      id: "editorial",
      category: "EDITORIAL",
      author: "Finbytes Editorial Team",
      date: "January 21, 2026",
      title: "Global Perspectives: Navigating the New Economic Order",
      image:
        "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=1200&h=600&fit=crop",
      content: `The global economic landscape is undergoing its most significant transformation in decades. As traditional power structures shift and new alliances form, nations must adapt their strategies to remain competitive and relevant.

The rise of digital economies has fundamentally altered how countries interact and compete. Technology hubs are no longer confined to Silicon Valley or traditional financial centers. Cities across Asia, Africa, and Latin America are emerging as innovation powerhouses, challenging established norms.

Climate change has become an economic imperative, not just an environmental concern. Countries investing heavily in renewable energy and sustainable technologies are positioning themselves as leaders in the new green economy. This transition represents both challenges and unprecedented opportunities.

International cooperation has never been more critical. The pandemic exposed the fragility of global supply chains and the importance of collaborative frameworks. Nations that embrace multilateralism and build strong partnerships will be better equipped to handle future crises.

The role of emerging markets cannot be understated. These economies are driving global growth and innovation, demanding a seat at decision-making tables. The traditional power dynamics that defined the 20th century are giving way to a more multipolar world order.

As we navigate these changes, the need for informed, balanced perspectives becomes paramount. Understanding the interconnected nature of modern economies and the forces shaping them is essential for businesses, policymakers, and citizens alike.`,
    },
  };

  if (selectedArticle) {
    const article = articles[selectedArticle];
    return (
      <div className="finbytes-website">
        <header className="header">
          <div className="header-top">
            <div className="container">
              <div className="header-top-content">
                <div className="date-section">
                  <Calendar size={14} />
                  <span>{formatDate(currentTime)}</span>
                </div>
                <div className="time-section">
                  <Clock size={14} />
                  <span>{formatTime(currentTime)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="container">
            <div className="header-main">
              <div className="logo" onClick={() => setSelectedArticle(null)}>
                FINBYTES
              </div>
              <div className="header-links">
                <a href="#team">Our Team</a>
                <a href="#initiatives">Our Initiatives</a>
              </div>
            </div>

            <nav className="nav-menu">
              <a href="#" onClick={() => setSelectedArticle(null)}>
                Home
              </a>
              <a href="#">News</a>
              <a href="#">Markets</a>
              <a href="#">Economy</a>
              <a href="#">Banking & Finance</a>
              <a href="#">Taxation</a>
              <a href="#">Startups</a>
              <a href="#">Opinion</a>
              <a href="#">Editorial</a>
              <a href="#">More ▼</a>
            </nav>
          </div>
        </header>

        <main className="container article-page">
          <div className="article-header">
            <span className="article-category">{article.category}</span>
            <h1 className="article-title">{article.title}</h1>
            <div className="article-meta">
              <span>By {article.author}</span>
              <span>•</span>
              <span>{article.date}</span>
            </div>
          </div>

          <img
            src={article.image}
            alt={article.title}
            className="article-image"
          />

          <div className="article-content">
            {article.content.split("\n\n").map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="article-share">
            <h3>Share this article:</h3>
            <div className="share-buttons">
              <button>Facebook</button>
              <button>Twitter</button>
              <button>LinkedIn</button>
            </div>
          </div>

          <button
            onClick={() => setSelectedArticle(null)}
            className="back-button"
          >
            ← Back to Home
          </button>
        </main>

        <footer className="footer">
          <div className="container">
            <div className="footer-content">
              <div className="footer-section">
                <h3>FINBYTES</h3>
                <p>Your trusted source for financial news and insights</p>
              </div>
              <div className="footer-section">
                <h4>Quick Links</h4>
                <a href="#">Privacy Policy</a>
                <a href="#">Contact</a>
              </div>
              <div className="footer-section">
                <h4>Follow Us</h4>
                <a href="#">Facebook</a>
                <a href="#">Twitter</a>
                <a href="#">LinkedIn</a>
                <a href="#">YouTube</a>
              </div>
            </div>
            <div className="footer-bottom">
              <p>© 2026 Finbytes. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="finbytes-website">
      <header className="header">
        <div className="header-top">
          <div className="container">
            <div className="header-top-content">
              <div className="date-section">
                <Calendar size={14} />
                <span>{formatDate(currentTime)}</span>
              </div>
              <div className="time-section">
                <Clock size={14} />
                <span>{formatTime(currentTime)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="header-main">
            <div className="logo">FINBYTES</div>
            <div className="header-links">
              <a href="#team">Our Team</a>
              <a href="#initiatives">Our Initiatives</a>
            </div>
            <button
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          <nav className={`nav-menu ${mobileMenuOpen ? "active" : ""}`}>
            <a href="#">Home</a>
            <a href="#">News</a>
            <a href="#">Markets</a>
            <a href="#">Economy</a>
            <a href="#">Banking & Finance</a>
            <a href="#">Taxation</a>
            <a href="#">Startups</a>
            <a href="#">Opinion</a>
            <a href="#">Editorial</a>
            <a href="#">More ▼</a>
          </nav>
        </div>
      </header>

      <main className="container main-content">
        <div className="top-section">
          <div className="finbytes-slider">
            <div className="slider-box">
              <h2>FINBYTES OF THE DAY</h2>
              <div className="slider-content">
                <p className="slider-date">
                  {finbytesOfDay[flashNewsIndex].date}
                </p>
                <p className="slider-title">
                  {finbytesOfDay[flashNewsIndex].title}
                </p>
              </div>
              <div className="slider-dots">
                {finbytesOfDay.map((_, idx) => (
                  <button
                    key={idx}
                    className={idx === flashNewsIndex ? "active" : ""}
                    onClick={() => setFlashNewsIndex(idx)}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="top-stories-box">
            <h2>TOP STORIES</h2>
            <div className="stories-list">
              {topStories.slice(0, 3).map((story, idx) => (
                <div key={idx} className="story-card small">
                  <span className="story-category">{story.category}</span>
                  <h3>{story.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="featured-articles">
          <div
            className="featured-card"
            onClick={() => setSelectedArticle("modiG7")}
          >
            <div className="featured-image-wrapper">
              <img
                src="https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&h=500&fit=crop"
                alt="Modi G7 Visit"
              />
              <div className="featured-badge">THE BREAKDOWN</div>
              <div className="featured-author">by Rohan Dutta</div>
              <div className="featured-overlay">
                <h2>
                  Rebuilding Bridges: How Modi's G7 Visit Reopened India-Canada
                  Economic Dialogue
                </h2>
              </div>
            </div>
          </div>

          <div
            className="featured-card"
            onClick={() => setSelectedArticle("editorial")}
          >
            <div className="featured-image-wrapper">
              <div className="featured-placeholder">
                <p>Editorial Image</p>
              </div>
              <div className="featured-badge">EDITORIAL</div>
              <div className="featured-overlay">
                <h2>Global Perspectives: Navigating the New Economic Order</h2>
              </div>
            </div>
          </div>
        </div>

        <div className="news-section">
          <div className="news-column">
            <h2>MORE NEWS</h2>
            {topStories.map((story, idx) => (
              <div key={idx} className="story-card">
                <span className="story-category">{story.category}</span>
                <h3>{story.title}</h3>
              </div>
            ))}
          </div>

          <div className="news-column">
            <h2>SPOTLIGHT</h2>
            {spotlightStories.map((story, idx) => (
              <div key={idx} className="story-card">
                <span className="story-category">{story.category}</span>
                <h3>{story.title}</h3>
              </div>
            ))}
          </div>
        </div>

        <div className="archives-section">
          <div className="archives-main">
            <h2>ARCHIVES</h2>
            <div className="archives-grid">
              {finbytesOfDay.map((item, idx) => (
                <div key={idx} className="archive-item">
                  <p className="archive-date">{item.date}</p>
                  <p className="archive-title">{item.title}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="sidebar-ad">
            <div className="ad-box">
              <p className="ad-title">Advertisement</p>
              <p className="ad-size">300x600</p>
            </div>
          </div>
        </div>

        <div className="videos-section">
          <h2>OUR VIDEOS</h2>
          <div className="videos-grid">
            {videos.map((video, idx) => (
              <div key={idx} className="video-card">
                <div className="video-thumbnail">
                  <div className="play-button">▶</div>
                </div>
                <div className="video-info">
                  <h3>{video.title}</h3>
                  <p>{video.views} views</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="subscription-box">
          <h2>SUBSCRIBE TO OUR NEWSLETTER</h2>
          <div className="subscription-form">
            <input type="email" placeholder="Enter your email" />
            <button>SUBSCRIBE</button>
          </div>
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>FINBYTES</h3>
              <p>Your trusted source for financial news and insights</p>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <a href="#">Privacy Policy</a>
              <a href="#">Contact</a>
            </div>
            <div className="footer-section">
              <h4>Follow Us</h4>
              <a href="#">Facebook</a>
              <a href="#">Twitter</a>
              <a href="#">LinkedIn</a>
              <a href="#">YouTube</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 Finbytes. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default FinbytesWebsite;
