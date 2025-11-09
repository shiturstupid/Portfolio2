import React, { useState } from 'react';
import { Star } from 'lucide-react';
import './FeedbackWall.css';

const FeedbackWall = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [newFeedback, setNewFeedback] = useState({ name: '', rating: 0, comment: '' });
  const [showForm, setShowForm] = useState(false);
  const [hoverRating, setHoverRating] = useState(0); 

  const handleChange = (e) => {
    setNewFeedback({ ...newFeedback, [e.target.name]: e.target.value });
  };

  const handleRatingClick = (star) => {
    setNewFeedback({ ...newFeedback, rating: star });
  };

  const renderStars = (rating, interactive = false) => {
    return Array.from({ length: 5 }, (_, i) => {
      const filled = i < (interactive ? hoverRating || rating : rating);
      return (
        <span
          key={i}
          className={`star ${filled ? 'filled' : ''} ${interactive ? 'selectable' : ''}`}
          onClick={interactive ? () => handleRatingClick(i + 1) : undefined}
          onMouseEnter={interactive ? () => setHoverRating(i + 1) : undefined}
          onMouseLeave={interactive ? () => setHoverRating(0) : undefined}
        >
          <Star size={24} />
        </span>
      );
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const feedback = {
      ...newFeedback,
      id: Date.now(),
      date: new Date().toLocaleDateString(),
    };
    setFeedbacks([feedback, ...feedbacks]);
    setNewFeedback({ name: '', rating: 0, comment: '' });
    setShowForm(false);
  };

  return (
    <div className="feedback-wall">
      <h3>📬 Visitor Feedback</h3>

      <button className="toggle-button" onClick={() => setShowForm(!showForm)}>
        {showForm ? 'Cancel' : 'Leave Feedback'}
      </button>

      {showForm && (
        <form onSubmit={handleSubmit} className="feedback-form">
          <input
            name="name"
            placeholder="Your Name"
            value={newFeedback.name}
            onChange={handleChange}
            required
          />

          <div className="star-rating">
            {renderStars(newFeedback.rating, true)}
          </div>

          <textarea
            name="comment"
            placeholder="Your Comment"
            value={newFeedback.comment}
            onChange={handleChange}
            required
          />

          <button type="submit">Submit Feedback</button>
        </form>
      )}

      <div className="feedback-cards">
        {feedbacks.map((f) => (
          <div key={f.id} className="card fade-in">
            <p>
              <strong>{f.name}</strong>{' '}
              {f.rating === 5 && <span className="badge">Featured</span>}
            </p>
            <div className="star-rating">{renderStars(f.rating)}</div>
            <p>{f.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeedbackWall;
