import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_PRODUCT_REVIEWS } from './reviews.gql';
import { Star } from 'react-feather';
import classes from './Reviews.module.css';
import warningIcon from '@croco/v1.0.0/src/venia-ui/lib/components/CartPage/ProductListing/warning.svg';

const Reviews = ({ sku }) => {
    const { data, loading, error } = useQuery(GET_PRODUCT_REVIEWS, {
        variables: { sku },
        skip: !sku
    });

    if (loading) return <p>Loading reviews...</p>;
    if (error) return <p>Error loading reviews</p>;

    const reviews = data?.products?.items?.[0]?.reviews?.items || [];

    if (!reviews.length) {
        return <p>No reviews yet for this product.</p>;
    }

    const ratings = reviews.map(r => r.average_rating || 0);
    const overallRating =
        ratings.reduce((a, b) => a + b, 0) / ratings.length / 20;
    const totalReviews = reviews.length;

    return (
        <section className={classes.container}>
            <h2 className={classes.title}>Product Reviews</h2>

            <div className={classes.grid}>
                <div className={classes.overall}>
                    <h3 className={classes.overallTitle}>Overall Rating</h3>
                    <div className={classes.overallScore}>
                        {overallRating.toFixed(1)} / 5
                    </div>
                    <div className={classes.stars}>
                        {[1, 2, 3, 4, 5].map(star => (
                            <Star
                                key={star}
                                size={20}
                                fill={
                                    star <= overallRating ? '#f59e0b' : 'none'
                                }
                                stroke={
                                    star <= overallRating
                                        ? '#f59e0b'
                                        : '#d1d5db'
                                }
                            />
                        ))}
                    </div>
                    <p className={classes.overallText}>
                        Based on {totalReviews} reviews
                    </p>
                    <p className={classes.addReviewText}>
                        <img
                            src={warningIcon}
                            alt="Warning icon"
                            className={classes.warningIcon}
                        />
                        <span>
                            You can add a rating once you purchase the product
                            through the My Orders page
                        </span>
                    </p>
                </div>

                <div className={classes.reviewsSection}>
                    <h3>Customer Reviews</h3>
                    {reviews.map((review, index) => {
                        const starRating = (review.average_rating || 0) / 20;
                        return (
                            <div key={index} className={classes.reviewItem}>
                                <p className={classes.reviewHeader}>
                                    {review.summary} –
                                    <small>{review.nickname}</small>
                                </p>
                                <div className={classes.reviewStars}>
                                    {[1, 2, 3, 4, 5].map(star => (
                                        <Star
                                            key={star}
                                            size={16}
                                            fill={
                                                star <= starRating
                                                    ? '#f59e0b'
                                                    : 'none'
                                            }
                                            stroke={
                                                star <= starRating
                                                    ? '#f59e0b'
                                                    : '#d1d5db'
                                            }
                                        />
                                    ))}
                                </div>
                                <p className={classes.reviewText}>
                                    {review.text}
                                </p>
                                <span className={classes.reviewDate}>
                                    {new Date(
                                        review.created_at
                                    ).toLocaleDateString()}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Reviews;
