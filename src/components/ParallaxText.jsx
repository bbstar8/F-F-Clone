const ParallaxText = () => {
  const items = [
    { type: 'brand', text: 'Form&Fun' },
    { type: 'studio', text: 'Creative Technology Studio' },
    { type: 'brand', text: 'Form&Fun' },
    { type: 'studio', text: 'Creative Technology Studio' }
  ];

  const duplicatedItems = [...items, ...items];

  return (
    <section className="parallax-section">
      <div className="parallax-container">
        {duplicatedItems.map((item, index) => (
          <div key={index} className="parallax-item">
            {item.type === 'brand' ? (
              <div className="parallax-brand">
                {item.text}
              </div>
            ) : (
              <div className="parallax-studio">
                {item.text.split(' ').map((word, wordIndex) => (
                  <span key={wordIndex}>{word}</span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default ParallaxText;