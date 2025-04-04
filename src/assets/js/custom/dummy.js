// Star Rating Functionality
document.addEventListener('DOMContentLoaded', function() {
  const architectCards = document.querySelectorAll('.card');
  
  architectCards.forEach((card, cardIndex) => {
    const starRatingContainer = card.querySelector('p:first-of-type');
    
    if (starRatingContainer) {
      starRatingContainer.innerHTML = '';
      
      for (let i = 1; i <= 5; i++) {
        const star = document.createElement('img');
        star.src = './assets/images/homepage/star-unrated.svg'; 
        star.alt = 'Star';
        star.classList.add('rating-star');
        star.dataset.value = i;
        star.dataset.cardIndex = cardIndex;
        star.style.width = '20px';
        star.style.height = '20px';
        star.style.marginRight = '5px';
        star.style.cursor = 'pointer';
        
        star.addEventListener('mouseover', function() {
          const value = parseInt(this.dataset.value);
          const cardIdx = parseInt(this.dataset.cardIndex);
          const stars = document.querySelectorAll(`.rating-star[data-card-index="${cardIdx}"]`);
          
          stars.forEach((s, index) => {
            if (index < value) {
              s.src = './assets/images/homepage/star-rated.svg';
            } else {
              s.src = './assets/images/homepage/star-unrated.svg';
            }
          });
        });
        
        star.addEventListener('mouseout', function() {
          const cardIdx = parseInt(this.dataset.cardIndex);
          const stars = document.querySelectorAll(`.rating-star[data-card-index="${cardIdx}"]`);
          const ratingValue = parseInt(starRatingContainer.dataset.rating || 0);
          
          stars.forEach((s, index) => {
            if (index < ratingValue) {
              s.src = './assets/images/homepage/star-rated.svg';
            } else if (index === ratingValue && starRatingContainer.dataset.hasHalfStar) {
              s.src = './assets/images/homepage/star-half-rated.svg';
            } else {
              s.src = './assets/images/homepage/star-unrated.svg';
            }
          });
        });
        
        star.addEventListener('click', function(e) {
          const value = parseInt(this.dataset.value);
          const cardIdx = parseInt(this.dataset.cardIndex);
          const stars = document.querySelectorAll(`.rating-star[data-card-index="${cardIdx}"]`);
          const rect = this.getBoundingClientRect();
          const isHalfStar = e.clientX - rect.left < rect.width / 2;
          
          starRatingContainer.dataset.rating = isHalfStar ? value - 0.5 : value;
          starRatingContainer.dataset.hasHalfStar = isHalfStar ? 'true' : '';
          
          stars.forEach((s, index) => {
            if (index + 1 < value) {
              s.src = './assets/images/homepage/star-rated.svg';
            } else if (index + 1 === value && isHalfStar) {
              s.src = './assets/images/homepage/star-half-rated.svg';
            } else if (index + 1 === value) {
              s.src = './assets/images/homepage/star-rated.svg';
            } else {
              s.src = './assets/images/homepage/star-unrated.svg';
            }
          });
          
          const ratingText = document.querySelector(`.card:nth-child(${cardIdx + 1}) h5 + p span`);
          if (ratingText) {
            ratingText.textContent = `(${isHalfStar ? value - 0.5 : value})`;
          }
          
          console.log(`Card ${cardIdx} rated ${isHalfStar ? value - 0.5 : value} stars`);
        });
        
        starRatingContainer.appendChild(star);
      }
      
      const ratingSpan = document.createElement('span');
      ratingSpan.textContent = '(0)';
      ratingSpan.style.marginLeft = '5px';
      starRatingContainer.appendChild(ratingSpan);
    }
  });
});

// Search Func
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.querySelector('.search-input');
  const searchResults = document.querySelector('.search-results');
  
  // Define contractor categories
  const contractorTypes = [
      { name: "Architects", keyword: "architect", section: ".turnkey-cards" },
      { name: "Arch Designers", keyword: "arch designer", section: ".turnkey-cards" },
      { name: "Interior Architects", keyword: "interior architect", section: ".interior-cards" },
      { name: "Interior Designers", keyword: "interior designer", section: ".interior-cards" },
      { name: "Consultants", keyword: "consultant", section: ".consultants-cards" },
      { name: "Turnkey Contractors", keyword: "turnkey", section: ".turnkey-cards" },
      { name: "Carpenters", keyword: "carpenter", section: ".consultants-cards" },
      { name: "Landscape Designers", keyword: "landscape", section: ".interior-cards" }
  ];
  
  // Section headers
  const sectionHeaders = document.querySelectorAll('h3');
  
  // Add event listener for search input
  searchInput?.addEventListener('input', () => {
      const searchValue = searchInput.value.toLowerCase().trim();
      
      if (searchValue.length < 1) {
          searchResults.style.display = 'none';
          searchResults.innerHTML = '';
          return;
      }
      
      // Filter categories based on search value
      const filteredCategories = contractorTypes.filter(type => 
          type.name.toLowerCase().includes(searchValue) || 
          type.keyword.includes(searchValue)
      );
      
      // Display search suggestions
      displaySearchSuggestions(filteredCategories);
  });
  
  // Hide search results when clicking outside
  document.addEventListener('click', (event) => {
      if (!searchInput.contains(event.target) && !searchResults.contains(event.target)) {
          searchResults.style.display = 'none';
      }
  });
  
  // Function to display search suggestions
  function displaySearchSuggestions(categories) {
      // Clear previous results
      searchResults.innerHTML = '';
      
      if (categories.length === 0) {
          searchResults.style.display = 'none';
          return;
      }
      
      // Style the search results container
      searchResults.style.display = 'block';
      searchResults.style.position = 'absolute';
      searchResults.style.width = `${searchInput.parentElement.offsetWidth}px`;
      searchResults.style.top = `${searchInput.parentElement.offsetTop + searchInput.parentElement.offsetHeight}px`;
      searchResults.style.left = `${searchInput.parentElement.offsetLeft}px`;
      searchResults.style.backgroundColor = '#fff';
      searchResults.style.border = '1px solid #ddd';
      searchResults.style.borderRadius = '0 0 5px 5px';
      searchResults.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
      searchResults.style.zIndex = '1000';
      searchResults.style.maxHeight = '350px';
      searchResults.style.overflowY = 'auto';
      
      // Create suggestion items
      categories.forEach(category => {
          const suggestionItem = document.createElement('div');
          suggestionItem.className = 'search-suggestion-item';
          suggestionItem.textContent = category.name;
          suggestionItem.style.padding = '12px 15px';
          suggestionItem.style.borderBottom = '1px solid #eee';
          suggestionItem.style.cursor = 'pointer';
          
          // Add hover effect
          suggestionItem.addEventListener('mouseenter', () => {
              suggestionItem.style.backgroundColor = '#f9f9f9';
          });
          
          suggestionItem.addEventListener('mouseleave', () => {
              suggestionItem.style.backgroundColor = '';
          });
          
          // Add click handler
          suggestionItem.addEventListener('click', () => {
              searchInput.value = category.name;
              searchResults.style.display = 'none';
              
              // Filter the page to show only selected category
              filterPageContent(category);
          });
          
          searchResults.appendChild(suggestionItem);
      });
  }
  
  // Function to filter page content based on selected category
  function filterPageContent(selectedCategory) {
      // First hide all sections
      const allSections = document.querySelectorAll('section');
      const cardSections = Array.from(allSections).filter(section => 
          section.querySelector('.cards-wrapper')
      );
      
      // Keep the search section visible, hide card sections
      cardSections.forEach(section => {
          section.style.display = 'none';
      });
      
      // Create a new section for showing filtered results
      const filteredSection = document.createElement('section');
      filteredSection.className = 'bg-base3 px-0 px-xl-5 filtered-results';
      filteredSection.innerHTML = `
          <div class="px-0 px-xxl-4">
              <h3 class="text-black fw-medium ps-3 ps-xl-0 ps-xxl-5 py-5">
                  ${selectedCategory.name}
              </h3>
              <div class="cards-wrapper container-fluid d-flex flex-wrap gap-3 gap-xxl-4 ps-4 px-xl-0 px-xxl-5">
                  <!-- Cards will be added here -->
              </div>
              <div class="d-flex justify-content-center py-4">
                  <button class="rounded-5 py-3 px-5 border-0 bg-darkbrown text-white clear-filter">Clear Filter</button>
              </div>
          </div>
      `;
      
      // Insert after the search section
      const searchSection = document.querySelector('section:nth-child(2)');
      searchSection.after(filteredSection);
      
      // Find all matching cards and clone them into our new section
      const cards = document.querySelectorAll(selectedCategory.section);
      const cardsContainer = filteredSection.querySelector('.cards-wrapper');
      
      cards.forEach(card => {
          const cardClone = card.cloneNode(true);
          // Ensure each card takes up more width in the flexbox
          cardClone.style.flex = '0 0 auto';
          cardClone.style.width = 'calc(33.333% - 1rem)';
          cardClone.style.margin = '0.5rem';
          
          // Initialize swiper for the cloned card if needed
          initSwiperForCard(cardClone);
          
          cardsContainer.appendChild(cardClone);
      });
      
      // Add clear filter functionality
      const clearFilterBtn = filteredSection.querySelector('.clear-filter');
      clearFilterBtn.addEventListener('click', () => {
          // Remove the filtered section
          filteredSection.remove();
          
          // Show all original sections again
          cardSections.forEach(section => {
              section.style.display = 'block';
          });
      });
  }
  
  // Helper function to initialize Swiper for cloned cards
  function initSwiperForCard(card) {
      const swiperElement = card.querySelector('.swiper');
      if (swiperElement) {
          new Swiper(swiperElement, {
              pagination: {
                  el: swiperElement.querySelector('.swiper-pagination'),
                  clickable: true,
              },
              navigation: {
                  nextEl: swiperElement.querySelector('.swiper-button-next'),
                  prevEl: swiperElement.querySelector('.swiper-button-prev'),
              },
          });
      }
  }
});



  searchInput.addEventListener('input', ()=>{
    const searchVal = searchInput.value.toLowerCase();
  })