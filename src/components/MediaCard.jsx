function MediaCard({ title, cover, rating, type }) {
  return (
    <div className="media-card">
      <img src={cover} alt={title} />
      <h3>{title}</h3>
      <p> {rating}</p>
      {type && <span className="type">{type}</span>}
    </div>
  );
}

export default MediaCard;