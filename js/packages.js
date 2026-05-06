// ── Filter Packages ──
const typeFilter = document.getElementById('type-filter');
const budgetFilter = document.getElementById('budget-filter');
const durationFilter = document.getElementById('duration-filter');
const resetPkgBtn = document.getElementById('reset-pkg-btn');
const pkgCards = document.querySelectorAll('.pkg-card-full');

function filterPackages() {
  const selectedType = typeFilter.value;
  const selectedBudget = budgetFilter.value;
  const selectedDuration = durationFilter.value;

  pkgCards.forEach(card => {
    const type = card.getAttribute('data-type');
    const budget = card.getAttribute('data-budget');
    const duration = card.getAttribute('data-duration');

    const matchesType = selectedType === 'all' || type === selectedType;
    const matchesBudget = selectedBudget === 'all' || budget === selectedBudget;
    const matchesDuration = selectedDuration === 'all' || duration === selectedDuration;

    if (matchesType && matchesBudget && matchesDuration) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });
}

if (typeFilter) typeFilter.addEventListener('change', filterPackages);
if (budgetFilter) budgetFilter.addEventListener('change', filterPackages);
if (durationFilter) durationFilter.addEventListener('change', filterPackages);

if (resetPkgBtn) {
  resetPkgBtn.addEventListener('click', () => {
    typeFilter.value = 'all';
    budgetFilter.value = 'all';
    durationFilter.value = 'all';
    filterPackages();
  });
}
