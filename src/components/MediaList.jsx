import MediaCard from "./MediaCard";

function MediaList({ title, items }) {
  return (
    <section className="media-list">
      <h2>{title}</h2>
      <div className="media-grid">
        {items.map((item) => (
          <MediaCard key={item.id} {...item} />
        ))}
      </div>
    </section>
  );
}

export default MediaList;