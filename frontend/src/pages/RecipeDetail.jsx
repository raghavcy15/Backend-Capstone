
import { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { request } from '../api';
import { useAuth } from '../context/AuthContext';
import Notice from '../components/Notice';
import RecipeImage from '../components/RecipeImage';

export default function RecipeDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [recipe, setRecipe] = useState(null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState('');
  const [rating, setRating] = useState(5);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  async function load() {
    const [r, c] = await Promise.all([
      request(`/recipes/${id}`),
      request(`/comments/${id}`)
    ]);

    setRecipe(r.recipe);
    setComments(c.comments);
  }

  useEffect(() => {
    load().catch(e => setError(e.message));
  }, [id]);

  async function review(e) {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      await request('/comments', {
        method: 'POST',
        body: JSON.stringify({ recipeId: id, text, rating })
      });

      setText('');
      setMessage('Your review has been added.');
      await load();
    } catch (e) {
      setError(e.message);
    }
  }

  async function deleteComment(commentId) {
    if (!confirm('Are you sure you want to delete this comment?')) return;

    setDeletingId(commentId);
    setError('');
    setMessage('');

    try {
      await request(`/comments/${commentId}`, {
        method: 'DELETE'
      });

      setComments(prev => prev.filter(c => c._id !== commentId));
      setMessage('Comment deleted successfully.');
    } catch (e) {
      setError(e.message);
    } finally {
      setDeletingId(null);
    }
  }

  async function report() {
    const reason = prompt('Why are you reporting this recipe?');
    if (!reason) return;

    try {
      await request(`/recipes/${id}/report`, {
        method: 'POST',
        body: JSON.stringify({ reason })
      });
      setMessage('Report sent to moderators.');
    } catch (e) {
      setError(e.message);
    }
  }

  async function remove() {
    if (!confirm('Delete this recipe?')) return;

    try {
      await request(`/recipes/${id}`, {
        method: 'DELETE'
      });
      navigate('/');
    } catch (e) {
      setError(e.message);
    }
  }

  if (!recipe) {
    return (
      <main className="page-shell">
        <Notice message={error} error />
        <div className="loading">Loading recipe…</div>
      </main>
    );
  }

  const owner = user && recipe.author?._id === user.id;

  return (
    <main className="page-shell detail-page">
      <Link to="/" className="back-link">
        ← Back to recipes
      </Link>

      <Notice message={error} error />
      <Notice message={message} />

      <div className="detail-hero">
        <RecipeImage src={recipe.imageUrl} alt={recipe.title} />

        <div>
          <span className="category-pill static">
            {recipe.category}
          </span>

          <h1>{recipe.title}</h1>
          <p>{recipe.description}</p>

          <div className="detail-meta">
            <span>By {recipe.author?.name || 'Community'}</span>
            <span>
              ★ {recipe.averageRating} ({recipe.ratingCount} reviews)
            </span>
          </div>

          {(owner || user?.role === 'admin') && (
            <div className="inline-actions">
              <Link className="btn btn-outline" to={`/recipes/${id}/edit`}>
                Edit recipe
              </Link>

              <button className="btn btn-outline" onClick={remove}>
                Delete
              </button>
            </div>
          )}

          {user && (
            <button className="text-link report-link" onClick={report}>
              Report this recipe
            </button>
          )}
        </div>
      </div>

      <div className="detail-columns">
        <section>
          <span className="eyebrow">LET'S GET COOKING</span>
          <h2>Ingredients</h2>

          <ul className="ingredient-list">
            {recipe.ingredients.map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
        </section>

        <section>
          <span className="eyebrow">STEP BY STEP</span>
          <h2>Method</h2>

          <ol className="steps-list">
            {recipe.steps.map((x, i) => (
              <li key={i}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                {x}
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section className="reviews">
        <span className="eyebrow">COMMUNITY NOTES</span>
        <h2>Ratings & comments</h2>

        {user ? (
          <form className="review-form" onSubmit={review}>
            <label>
              Your rating
              <select
                value={rating}
                onChange={e => setRating(Number(e.target.value))}
              >
                {[5, 4, 3, 2, 1].map(n => (
                  <option value={n} key={n}>
                    {n} stars
                  </option>
                ))}
              </select>
            </label>

            <label>
              Your comment
              <textarea
                value={text}
                onChange={e => setText(e.target.value)}
                required
                maxLength="1000"
              />
            </label>

            <button className="btn btn-primary">
              Post review
            </button>
          </form>
        ) : (
          <p>
            <Link to="/login">Log in</Link> to leave a review.
          </p>
        )}

        {comments.map(c => {
          const commentOwner = user && c.user?._id === user.id;
          const canDelete = commentOwner || user?.role === 'admin';

          return (
            <article className="comment" key={c._id}>
              <b>
                {c.user?.name || 'Member'}
                <span> ★ {c.rating}/5</span>
              </b>

              <p>{c.text}</p>

              {canDelete && (
                <button
                  className="btn btn-outline"
                  onClick={() => deleteComment(c._id)}
                  disabled={deletingId === c._id}
                >
                  {deletingId === c._id ? 'Deleting...' : 'Delete comment'}
                </button>
              )}
            </article>
          );
        })}
      </section>
    </main>
  );
}
