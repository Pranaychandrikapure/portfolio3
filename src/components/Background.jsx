export default function Background() {
  return (
    <div className="panther-bg-container" aria-hidden="true">
      <div className="shooting-stars-container">
        {Array.from({ length: 5 }, (_, i) => <span className="shooting-star" key={i} />)}
      </div>
    </div>
  );
}
