import { useState } from 'react';

const Awards = () => {
  const [currentAward, setCurrentAward] = useState(0);

  const awards = [
    {
      id: 1,
      number: "01",
      project: "Form&Fun Portfolio",
      categories: [
        "1x Site of the Day",
        "1x Portfolio Honors", 
        "1x Developer Award",
        "1x Honorable mention"
      ],
      year: "2025",
      awarder: "Awwwards"
    },
    {
      id: 2,
      number: "02",
      project: "Form&Fun Portfolio",
      categories: [
        "1x Site of the Day",
        "1x Portfolio Honors", 
        "1x Developer Award",
        "1x Honorable mention"
      ],
      year: "2025",
      awarder: "Awwwards"
    },
    {
      id: 3,
      number: "03",
      project: "Form&Fun Portfolio",
      categories: [
        "1x Site of the Day",
        "1x Portfolio Honors", 
        "1x Developer Award",
        "1x Honorable mention"
      ],
      year: "2025",
      awarder: "Awwwards"
    },
    {
      id: 4,
      number: "04",
      project: "Form&Fun Portfolio",
      categories: [
        "1x Site of the Day",
        "1x Portfolio Honors", 
        "1x Developer Award",
        "1x Honorable mention"
      ],
      year: "2025",
      awarder: "Awwwards"
    },
    {
      id: 5,
      number: "05",
      project: "Form&Fun Portfolio",
      categories: [
        "1x Site of the Day",
        "1x Portfolio Honors", 
        "1x Developer Award",
        "1x Honorable mention"
      ],
      year: "2025",
      awarder: "Awwwards"
    },
    {
      id: 6,
      number: "06",
      project: "Form&Fun Portfolio",
      categories: [
        "1x Site of the Day",
        "1x Portfolio Honors", 
        "1x Developer Award",
        "1x Honorable mention"
      ],
      year: "2025",
      awarder: "Awwwards"
    },
    {
      id: 7,
      number: "07",
      project: "Form&Fun Portfolio",
      categories: [
        "1x Site of the Day",
        "1x Portfolio Honors", 
        "1x Developer Award",
        "1x Honorable mention"
      ],
      year: "2025",
      awarder: "Awwwards"
    },
    {
      id: 8,
      number: "08",
      project: "Form&Fun Portfolio",
      categories: [
        "1x Site of the Day",
        "1x Portfolio Honors", 
        "1x Developer Award",
        "1x Honorable mention"
      ],
      year: "2025",
      awarder: "Awwwards"
    },
    {
      id: 9,
      number: "09",
      project: "Form&Fun Portfolio",
      categories: [
        "1x Site of the Day",
        "1x Portfolio Honors", 
        "1x Developer Award",
        "1x Honorable mention"
      ],
      year: "2025",
      awarder: "Awwwards"
    },
    {
      id: 10,
      number: "10",
      project: "Form&Fun Portfolio",
      categories: [
        "1x Site of the Day",
        "1x Portfolio Honors", 
        "1x Developer Award",
        "1x Honorable mention"
      ],
      year: "2025",
      awarder: "Awwwards"
    },
    {
      id: 11,
      number: "11",
      project: "Form&Fun Portfolio",
      categories: [
        "1x Site of the Day",
        "1x Portfolio Honors", 
        "1x Developer Award",
        "1x Honorable mention"
      ],
      year: "2025",
      awarder: "Awwwards"
    }
  ];

  const scrollToAward = (index) => {
    setCurrentAward(index);
    const container = document.querySelector('.awards-carousel-container');
    const slide = document.querySelectorAll('.awards-slide')[index];
    if (container && slide) {
      container.scrollTo({
        left: slide.offsetLeft - container.offsetLeft,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="awards">
      <div className="awards-container">
        <h2 className="awards-title">
          <span>AN AWARD</span>
          <span>WINNING</span>
          <span>STUDIO</span>
        </h2>
        
        <div className="awards-carousel-container">
          {awards.map((award) => (
            <div
              key={award.id}
              className="awards-slide"
            >
              <div className="award-content">
                <div className="award-divider"></div>
                
                <div className="award-number">
                  {award.number}
                </div>
                
                <div className="award-details">
                  <div className="award-group">
                    <span className="award-label">Project</span>
                    <span className="award-value award-project">
                      {award.project}
                    </span>
                  </div>
                  
                  <div className="award-group">
                    <span className="award-label">Awarded by</span>
                    <span className="award-value">
                      {award.awarder}
                    </span>
                  </div>
                  
                  <div className="award-group">
                    <span className="award-label">Category</span>
                    <div className="award-category-items">
                      {award.categories.map((category, catIndex) => (
                        <span key={catIndex} className="award-category-item">
                          {category}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="award-group">
                    <span className="award-label">Year</span>
                    <span className="award-value">
                      {award.year}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="awards-dots">
          {awards.map((_, index) => (
            <div
              key={index}
              className={`award-dot ${index === currentAward ? 'active' : ''}`}
              onClick={() => scrollToAward(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Awards;