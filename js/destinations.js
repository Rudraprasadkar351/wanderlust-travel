// ── Filter & Search Destinations ──
const regionFilter = document.getElementById('region-filter');
const searchInput = document.getElementById('search-input');
const resetBtn = document.getElementById('reset-btn');
const destCards = document.querySelectorAll('.dest-card-main');

function filterDestinations() {
  const selectedRegion = regionFilter.value;
  const searchQuery = searchInput.value.toLowerCase();

  destCards.forEach(card => {
    const region = card.getAttribute('data-region');
    const title = card.querySelector('h3').textContent.toLowerCase();
    const desc = card.querySelector('.dest-desc-main').textContent.toLowerCase();

    const matchesRegion = selectedRegion === 'all' || region === selectedRegion;
    const matchesSearch = title.includes(searchQuery) || desc.includes(searchQuery);

    if (matchesRegion && matchesSearch) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });
}

if (regionFilter) {
  regionFilter.addEventListener('change', filterDestinations);
}

if (searchInput) {
  searchInput.addEventListener('input', filterDestinations);
}

if (resetBtn) {
  resetBtn.addEventListener('click', () => {
    regionFilter.value = 'all';
    searchInput.value = '';
    filterDestinations();
  });
}
