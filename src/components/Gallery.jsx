function Gallery() {
  const quotes = [
    {
      emoji: "🌷",
      title: "One step at a time",
      text: "You don't have to do everything today."
    },
    {
      emoji: "🦋",
      title: "Trust your journey",
      text: "Every little effort is progress."
    },
    {
      emoji: "☁️",
      title: "Take a breath",
      text: "Rest is part of productivity."
    },
    {
      emoji: "✨",
      title: "Believe in yourself",
      text: "You are building your future."
    }
  ];

  return (
    <section className="gallery">
      <p className="subtitle">A LITTLE REMINDER</p>
      <h2>Your Daily Inspiration 💜</h2>

      <div className="gallery-grid">
        {quotes.map((quote, index) => (
          <div className="quote-card" key={index}>
            <span>{quote.emoji}</span>
            <h3>{quote.title}</h3>
            <p>{quote.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;