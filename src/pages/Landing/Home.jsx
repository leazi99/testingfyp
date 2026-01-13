import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Button from '../../components/Button';
import Card from '../../components/Card';
import { Search, Code, PenTool, BarChart3, Megaphone, Smartphone, Video } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <Navbar />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content container">
          <h1 className="hero-title">
            Find the perfect <span className="highlight">freelance services</span><br /> for your business
          </h1>
          <p className="hero-subtitle">
            Connect with top talent, from developers to designers, ready to tackle your projects.
          </p>

          <div className="hero-search glass">
            <Search className="search-icon" size={20} />
            <input
              type="text"
              placeholder="What service are you looking for?"
              className="search-input"
            />
            <Button size="lg" className="search-btn">Search</Button>
          </div>

          <div className="hero-tags">
            <span>Popular:</span>
            <span className="tag">Web Design</span>
            <span className="tag">WordPress</span>
            <span className="tag">Logo Design</span>
            <span className="tag">AI Services</span>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section categories-section">
        <div className="container">
          <h2 className="section-title">Explore by Category</h2>

          <div className="categories-grid">
            <CategoryCard icon={Code} label="Programming & Tech" />
            <CategoryCard icon={PenTool} label="Graphics & Design" />
            <CategoryCard icon={Megaphone} label="Digital Marketing" />
            <CategoryCard icon={BarChart3} label="Business" />
            <CategoryCard icon={Smartphone} label="Mobile Apps" />
            <CategoryCard icon={Video} label="Video & Animation" />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

const CategoryCard = ({ icon: Icon, label }) => (
  <Card className="category-card" hover>
    <Icon size={32} className="category-icon" />
    <span className="category-label">{label}</span>
  </Card>
);

export default Home;
