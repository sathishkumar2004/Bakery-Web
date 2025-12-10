import './Services.css';

const Services = () => {
    const services = [
        {
            icon: '🥖',
            title: 'Artisan Breads',
            description: 'Handcrafted sourdough, baguettes, and rustic loaves baked fresh daily with organic ingredients',
            price: 'From $4.99',
            image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop'
        },
        {
            icon: '🥐',
            title: 'French Pastries',
            description: 'Buttery croissants, pain au chocolat, and delicate patisseries made with traditional techniques',
            price: 'From $3.99',
            image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop'
        },
        {
            icon: '🎂',
            title: 'Custom Cakes',
            description: 'Beautiful custom cakes for any occasion, designed and decorated to perfection',
            price: 'From $49.99',
            image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop'
        },
        {
            icon: '🍪',
            title: 'Cookies & Treats',
            description: 'Freshly baked cookies, brownies, and sweet treats that melt in your mouth',
            price: 'From $2.99',
            image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&auto=format&fit=crop'
        },
        {
            icon: '🧁',
            title: 'Cupcakes',
            description: 'Gourmet cupcakes in various flavors with premium frosting and decorations',
            price: 'From $3.49',
            image: 'https://images.unsplash.com/photo-1587668178277-295251f900ce?w=600&auto=format&fit=crop'
        },
        {
            icon: '☕',
            title: 'Coffee & Beverages',
            description: 'Premium coffee, espresso drinks, and specialty teas to complement your treats',
            price: 'From $2.99',
            image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600&auto=format&fit=crop'
        }
    ];

    return (
        <section className="services section" id="services">
            <div className="container">
                <div className="section-header">
                    <span className="section-subtitle scroll-animate">What We Offer</span>
                    <h2 className="section-title scroll-animate delay-1">Our Services</h2>
                    <p className="section-description scroll-animate delay-2">
                        Discover our wide range of freshly baked goods and specialty items, all made with love and the finest ingredients
                    </p>
                </div>

                <div className="services-grid">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className={`service-card scroll-animate delay-${(index % 3) + 1}`}
                        >
                            <div className="service-card-inner">
                                <div className="service-front" style={{ backgroundImage: `url(${service.image})` }}>
                                    <div className="service-overlay"></div>
                                    <div className="service-content">
                                        <div className="service-icon">{service.icon}</div>
                                        <h3 className="service-title">{service.title}</h3>
                                        <p className="service-description">{service.description}</p>
                                        <div className="service-price">{service.price}</div>
                                        <button className="service-link">
                                            <span>Learn More</span>
                                            <span className="arrow">→</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="services-cta scroll-animate delay-4">
                    <div className="cta-content">
                        <h3>Can't Find What You're Looking For?</h3>
                        <p>We offer custom orders and special requests. Contact us to discuss your needs!</p>
                        <button className="btn btn-accent">
                            Custom Order
                            <span>→</span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
