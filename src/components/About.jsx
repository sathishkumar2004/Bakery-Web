import { useState, useEffect } from 'react';
import './About.css';
import Cake from '../images/cake-1.jpg';

const About = () => {
    const [counters, setCounters] = useState({ years: 0, customers: 0, products: 0 });
    const [hasAnimated, setHasAnimated] = useState(false);

    const stats = [
        { id: 'years', label: 'Years Experience', target: 25, suffix: '+' },
        { id: 'customers', label: 'Happy Customers', target: 10000, suffix: '+' },
        { id: 'products', label: 'Daily Fresh Items', target: 500, suffix: '+' }
    ];

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !hasAnimated) {
                    setHasAnimated(true);
                    animateCounters();
                }
            },
            { threshold: 0.3 }
        );

        const section = document.querySelector('.about-stats');
        if (section) observer.observe(section);

        return () => {
            if (section) observer.unobserve(section);
        };
    }, [hasAnimated]);

    const animateCounters = () => {
        stats.forEach((stat) => {
            let current = 0;
            const increment = stat.target / 60;
            const timer = setInterval(() => {
                current += increment;
                if (current >= stat.target) {
                    current = stat.target;
                    clearInterval(timer);
                }
                setCounters((prev) => ({ ...prev, [stat.id]: Math.floor(current) }));
            }, 30);
        });
    };

    return (
        <section className="about section" id="about">
            <div className="container">
                <div className="section-header">
                    <span className="section-subtitle scroll-animate">Our Story</span>
                    <h2 className="section-title scroll-animate delay-1">About Artisan Bakery</h2>
                    <p className="section-description scroll-animate delay-2">
                        Crafting delicious memories since 1999 with passion, tradition, and the finest ingredients
                    </p>
                </div>

                <div className="about-content">
                    <div className="about-image-wrapper scroll-animate delay-1">
                        <div className="about-image">
                            <img
                                src={Cake}
                                alt="Baker at work"
                            />
                            <div className="image-overlay">
                                <div className="play-button">
                                    <span>▶</span>
                                </div>
                            </div>
                        </div>
                        <div className="about-badge">
                            <div className="badge-icon">🏆</div>
                            <div className="badge-text">
                                <strong>Award Winning</strong>
                                <span>Bakery 2023</span>
                            </div>
                        </div>
                    </div>

                    <div className="about-text scroll-animate delay-2">
                        <h3>Baking Excellence Since 1999</h3>
                        <p>
                            For over two decades, we've been dedicated to the art of baking, creating bread, pastries, and
                            desserts that bring joy to our community. Every item is handcrafted using traditional techniques
                            passed down through generations.
                        </p>
                        <p>
                            We source only the finest ingredients, from organic flour to premium chocolate, ensuring every
                            bite is a testament to our commitment to quality. Our master bakers start before dawn to bring
                            you the freshest baked goods every single day.
                        </p>

                        <div className="about-features">
                            <div className="feature">
                                <span className="feature-icon">🌾</span>
                                <div>
                                    <h4>100% Organic</h4>
                                    <p>Locally sourced ingredients</p>
                                </div>
                            </div>
                            <div className="feature">
                                <span className="feature-icon">👨‍🍳</span>
                                <div>
                                    <h4>Expert Bakers</h4>
                                    <p>25+ years experience</p>
                                </div>
                            </div>
                            <div className="feature">
                                <span className="feature-icon">⏰</span>
                                <div>
                                    <h4>Daily Fresh</h4>
                                    <p>Baked fresh every morning</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="about-stats scroll-animate delay-3">
                    {stats.map((stat) => (
                        <div key={stat.id} className="stat-card">
                            <div className="stat-number">
                                {counters[stat.id].toLocaleString()}
                                {stat.suffix}
                            </div>
                            <div className="stat-label">{stat.label}</div>
                            <div className="stat-decoration"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
