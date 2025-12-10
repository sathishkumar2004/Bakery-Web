import { useState, useEffect } from 'react';
import './Hero.css';

import Image1 from '../images/img1.jpg';
import Image2 from '../images/img2.jpg';
import Image3 from '../images/img3.jpg';

const Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        {
            title: "Freshly Baked Every Morning",
            subtitle: "Artisan Breads & Pastries",
            description: "Experience the authentic taste of handcrafted bakery delights",
            image: Image1
        },
        {
            title: "Traditional Recipes, Modern Taste",
            subtitle: "Crafted With Love",
            description: "Made with the finest ingredients and time-honored techniques",
            image: Image2
        },
        {
            title: "Sweet Moments, Perfect Treats",
            subtitle: "Cakes & Desserts",
            description: "Creating memorable moments with every delicious bite",
            image: Image3
        }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 6000);

        return () => clearInterval(interval);
    }, []);

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    const scrollToContact = () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    const scrollToServices = () => {
        document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="hero" id="home">
            <div className="hero-slider">
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
                        style={{ backgroundImage: `url(${slide.image})` }}
                    >
                        <div className="hero-overlay"></div>
                    </div>
                ))}
            </div>

            <div className="hero-content">
                <div className="container">
                    <div className="hero-text" key={currentSlide}>
                        <span className="hero-subtitle">
                            {slides[currentSlide].subtitle}
                        </span>
                        <h1 className="hero-title">
                            {slides[currentSlide].title}
                        </h1>
                        <p className="hero-description">
                            {slides[currentSlide].description}
                        </p>
                        <div className="hero-buttons">
                            <button className="btn btn-accent" onClick={scrollToContact}>
                                Order Now
                                <span>→</span>
                            </button>
                            <button className="btn btn-outline" onClick={scrollToServices}>
                                Explore Menu
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="hero-indicators">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        className={`indicator ${index === currentSlide ? 'active' : ''}`}
                        onClick={() => goToSlide(index)}
                        aria-label={`Go to slide ${index + 1}`}
                    >
                        <span className="indicator-progress"></span>
                    </button>
                ))}
            </div>
        </section>
    );
};

export default Hero;
