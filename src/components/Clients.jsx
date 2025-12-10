import './Clients.css';

const Clients = () => {
    const clients = [
        {
            name: "Sweet Moments Cafe",
            logo: "☕",
            testimonial: "The best bakery partner we could ask for! Their pastries are always fresh and delicious."
        },
        {
            name: "Grand Hotel",
            logo: "🏨",
            testimonial: "Artisan Bakery has been our trusted supplier for 5 years. Exceptional quality and service."
        },
        {
            name: "Urban Bistro",
            logo: "🍽️",
            testimonial: "Their artisan breads elevate our menu. Our customers love them!"
        },
        {
            name: "Wedding Bliss Co.",
            logo: "💒",
            testimonial: "They've created stunning wedding cakes for our events. True artists!"
        },
        {
            name: "Corporate Catering Plus",
            logo: "🏢",
            testimonial: "Reliable, professional, and delicious. Perfect for our corporate events."
        },
        {
            name: "Morning Brew Coffee",
            logo: "☕",
            testimonial: "Our partnership with Artisan Bakery has boosted our morning sales significantly."
        }
    ];

    return (
        <section className="clients section" id="clients">
            <div className="container">
                <h2 className="section-title animate-on-scroll">Our Happy Clients</h2>
                <p className="clients-subtitle animate-on-scroll">
                    Trusted by businesses and loved by customers across the city
                </p>

                <div className="clients-grid">
                    {clients.map((client, index) => (
                        <div
                            key={index}
                            className="client-card animate-on-scroll"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="client-logo">{client.logo}</div>
                            <h4>{client.name}</h4>
                            <p className="testimonial">"{client.testimonial}"</p>
                            <div className="rating">⭐⭐⭐⭐⭐</div>
                        </div>
                    ))}
                </div>

                {/* Trust Badges */}
                <div className="trust-badges animate-on-scroll">
                    <div className="badge">
                        <span className="badge-icon">✓</span>
                        <p>100% Organic</p>
                    </div>
                    <div className="badge">
                        <span className="badge-icon">✓</span>
                        <p>Daily Fresh</p>
                    </div>
                    <div className="badge">
                        <span className="badge-icon">✓</span>
                        <p>Award Winning</p>
                    </div>
                    <div className="badge">
                        <span className="badge-icon">✓</span>
                        <p>25+ Years</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Clients;
