import { useState } from 'react';
import './Reviews.css';

const Reviews = () => {
    const [currentReview, setCurrentReview] = useState(0);

    const reviews = [
        {
            name: 'Sarah Johnson',
            role: 'Regular Customer',
            image: 'https://i.pravatar.cc/150?img=1',
            rating: 5,
            review: 'The best bakery in town! Their sourdough bread is absolutely incredible. Fresh, crusty, and full of flavor. I come here every weekend!',
            date: '2 weeks ago'
        },
        {
            name: 'Michael Chen',
            role: 'Food Blogger',
            image: 'https://i.pravatar.cc/150?img=13',
            rating: 5,
            review: 'As a food blogger, I\'ve tried many bakeries, but Artisan Bakery stands out. Their attention to detail and quality ingredients make all the difference.',
            date: '1 month ago'
        },
        {
            name: 'Emma Davis',
            role: 'Wedding Client',
            image: 'https://i.pravatar.cc/150?img=5',
            rating: 5,
            review: 'They created our wedding cake and it was a masterpiece! Not only beautiful but absolutely delicious. Everyone at our wedding raved about it!',
            date: '3 weeks ago'
        },
        {
            name: 'David Martinez',
            role: 'Coffee Shop Owner',
            image: 'https://i.pravatar.cc/150?img=12',
            rating: 5,
            review: 'We source all our pastries from Artisan Bakery for our coffee shop. Our customers love them and always ask where we get them from!',
            date: '1 week ago'
        }
    ];

    const nextReview = () => {
        setCurrentReview((prev) => (prev + 1) % reviews.length);
    };

    const prevReview = () => {
        setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);
    };

    const goToReview = (index) => {
        setCurrentReview(index);
    };

    return (
        <section className="reviews section" id="reviews">
            <div className="container">
                <div className="section-header">
                    <span className="section-subtitle scroll-animate">Testimonials</span>
                    <h2 className="section-title scroll-animate delay-1">What Our Customers Say</h2>
                    <p className="section-description scroll-animate delay-2">
                        Don't just take our word for it - hear from our satisfied customers
                    </p>
                </div>

                <div className="reviews-container scroll-animate delay-3">
                    <div className="reviews-slider">
                        {reviews.map((review, index) => (
                            <div
                                key={index}
                                className={`review-card ${index === currentReview ? 'active' : ''} ${index < currentReview ? 'prev' : ''
                                    } ${index > currentReview ? 'next' : ''}`}
                            >
                                <div className="review-quote">"</div>
                                <div className="review-content">
                                    <div className="review-stars">
                                        {[...Array(review.rating)].map((_, i) => (
                                            <span key={i} className="star">⭐</span>
                                        ))}
                                    </div>
                                    <p className="review-text">{review.review}</p>
                                    <div className="review-author">
                                        <img src={review.image} alt={review.name} className="author-image" />
                                        <div className="author-info">
                                            <h4>{review.name}</h4>
                                            <p>{review.role}</p>
                                            <span className="review-date">{review.date}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="reviews-navigation">
                        <button className="nav-button prev" onClick={prevReview} aria-label="Previous review">
                            ⮜
                        </button>
                        <div className="reviews-dots">
                            {reviews.map((_, index) => (
                                <button
                                    key={index}
                                    className={`dot ${index === currentReview ? 'active' : ''}`}
                                    onClick={() => goToReview(index)}
                                    aria-label={`Go to review ${index + 1}`}
                                />
                            ))}
                        </div>
                        <button className="nav-button next" onClick={nextReview} aria-label="Next review">
                            ➤
                        </button>
                    </div>
                </div>

                <div className="trust-badges scroll-animate delay-4">
                    <div className="badge">
                        <div className="badge-icon">⭐</div>
                        <div className="badge-text">
                            <strong>4.9/5</strong>
                            <span>Customer Rating</span>
                        </div>
                    </div>
                    <div className="badge">
                        <div className="badge-icon">🏆</div>
                        <div className="badge-text">
                            <strong>Award Winning</strong>
                            <span>Best Bakery 2023</span>
                        </div>
                    </div>
                    <div className="badge">
                        <div className="badge-icon">🌾</div>
                        <div className="badge-text">
                            <strong>100% Organic</strong>
                            <span>Natural Ingredients</span>
                        </div>
                    </div>
                    <div className="badge">
                        <div className="badge-icon">✓</div>
                        <div className="badge-text">
                            <strong>Quality Assured</strong>
                            <span>Satisfaction Guaranteed</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Reviews;
