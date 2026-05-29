// Placeholder for scheduledTalks data, to be injected by the build script
// window.scheduledTalks = [...];

document.addEventListener('DOMContentLoaded', () => {
    const scheduleContainer = document.getElementById('schedule');
    const categorySearchInput = document.getElementById('categorySearch');
    let allTalks = window.scheduledTalks || []; // Use injected data or empty array

    function renderSchedule(talksToRender) {
        scheduleContainer.innerHTML = ''; // Clear previous schedule

        if (talksToRender.length === 0) {
            scheduleContainer.innerHTML = '<p>No talks found matching your criteria.</p>';
            return;
        }

        talksToRender.forEach(talk => {
            const talkCard = document.createElement('div');
            talkCard.classList.add('talk-card');
            talkCard.setAttribute('data-id', talk.id);

            if (talk.id === 'lunch-break') {
                talkCard.classList.add('lunch-break');
            }

            let speakersHtml = '';
            if (talk.speakers && talk.speakers.length > 0) {
                speakersHtml = `<p class="talk-speakers">${talk.speakers.join(' & ')}</p>`;
            }

            let categoriesHtml = '';
            if (talk.categories && talk.categories.length > 0) {
                categoriesHtml = `<div class="talk-categories">
                    ${talk.categories.map(cat => `<span class="category-tag">${cat}</span>`).join('')}
                </div>`;
            }

            talkCard.innerHTML = `
                <div class="talk-time">${talk.start_time} - ${talk.end_time}</div>
                <h3 class="talk-title">${talk.title}</h3>
                ${speakersHtml}
                ${categoriesHtml}
                <div class="talk-description">${talk.description}</div>
            `;

            talkCard.addEventListener('click', () => {
                // Toggle description visibility
                talkCard.classList.toggle('expanded');
            });

            scheduleContainer.appendChild(talkCard);
        });
    }

    function filterTalks() {
        const searchTerm = categorySearchInput.value.toLowerCase().trim();

        const filteredTalks = allTalks.filter(talk => {
            if (talk.id === 'lunch-break') {
                return true; // Always show lunch break
            }
            if (!searchTerm) {
                return true; // Show all talks if no search term
            }
            return talk.categories && talk.categories.some(category =>
                category.toLowerCase().includes(searchTerm)
            );
        });
        renderSchedule(filteredTalks);
    }

    // Debounce the input for better performance
    let debounceTimer;
    categorySearchInput.addEventListener('input', () => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(filterTalks, 300);
    });

    // Initial render
    renderSchedule(allTalks);
});
