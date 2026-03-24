import { trending_movies } from "../data/trending_movies";
import { top_shows } from "../data/top_shows";
import MediaCard from "../components/MediaCard";

function Media() {
  const allMedia = [...trending_movies, ...top_shows];

  return (
    <div className="media-page">
      <h2>All Media</h2>
      <div className="media-grid">
        {allMedia.map((item) => (
          <MediaCard key={item.id} {...item} />
        ))}
      </div>
    </div>
  );
}

export default Media;