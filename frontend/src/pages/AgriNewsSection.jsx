import React, { useState, useEffect } from 'react';

const AgriNewsSection = () => {
  const articles = [
    {
      id: 1,
      image: "greenhouse.webp", 
      date: "3 Sep, 2023",
      author: "Kevin Martin",
      comments: 2,
      title: "Modern greenhouse technology and controlled environments",
      description: "How advanced climate control and monitoring systems are transforming crop yields and sustainability."
    },
    {
      id: 2,
      image: "rows.jpg", 
      date: "3 Sep, 2023",
      author: "Kevin Martin",
      comments: 3,
      title: "Precision farming: Row optimization and soil health",
      description: "Strategies for farmers to maximize field potential through data-driven planting and rotation practices."
    },
    {
      id: 3,
      image: "barn_field.webp", 
      date: "3 Sep, 2023",
      author: "Kevin Martin",
      comments: 1,
      title: "Farm infrastructure and sustainable operations",
      description: "How modern storage and equipment management are key to scaling sustainable agricultural production."
    }
  ];

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('news-section');
      if (element) {
        const position = element.getBoundingClientRect();
        if (position.top < window.innerHeight * 0.75) {
          setIsVisible(true);
        }
      }
    };

    handleScroll();
    
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div id="news-section" className="relative bg-[#f5f4eb] py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className={`mb-12 text-center transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-[0.28em] text-[#154212]">From the field</h3>
          <h2 className="relative mb-4 inline-block text-4xl font-black text-[#154212]">
            IQFarm insights
            <span className="absolute -bottom-2 left-0 h-1 w-full bg-[#ffb18a]"></span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {articles.map((article, index) => (
            <div
              key={article.id}
              className={`overflow-hidden rounded-xl border border-[#c2c9bb] bg-white shadow-soft transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="relative h-56 overflow-hidden">
                <img src={article.image} alt={article.title} className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
                <div className="absolute bottom-4 left-4">
                  <div className="rounded-full bg-[#154212] px-3 py-1 text-sm font-medium text-white">{article.date}</div>
                </div>
              </div>

              <div className="bg-white p-6">
                <div className="mb-4 flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#ffb18a]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <span className="text-gray-400">by {article.author}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#ffb18a]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                    </svg>
                    <span className="text-gray-400">{article.comments} Comments</span>
                  </div>
                </div>

                <h3 className="mb-3 text-xl font-bold text-[#1b1c17] transition-colors duration-300 hover:text-[#154212]">{article.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AgriNewsSection;