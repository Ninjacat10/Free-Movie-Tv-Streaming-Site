// script.js

// Mock Data representing TMDB API responses
const mockMovies = [
    {
        id: 872585,
        title: "Oppenheimer",
        year: "2023",
        rating: "8.1",
        type: "movie",
        poster: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg"
    },
    {
        id: 438631,
        title: "Dune",
        year: "2021",
        rating: "7.8",
        type: "movie",
        poster: "https://image.tmdb.org/t/p/w500/d5NXSklXoPeZyIUrxeVOUvLlE9Z.jpg"
    },
    {
        id: 693134,
        title: "Dune: Part Two",
        year: "2024",
        rating: "8.3",
        type: "movie",
        poster: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2TDpiO9JC.jpg"
    },
    {
        id: 76600,
        title: "Avatar: The Way of Water",
        year: "2022",
        rating: "7.6",
        type: "movie",
        poster: "https://image.tmdb.org/t/p/w500/t6HIqrHezINNdqIG0DflSy2109x.jpg"
    },
    {
        id: 634649,
        title: "Spider-Man: No Way Home",
        year: "2021",
        rating: "8.0",
        type: "movie",
        poster: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1R80vEMQ2alKRO.jpg"
    },
    {
        id: 414906,
        title: "The Batman",
        year: "2022",
        rating: "7.7",
        type: "movie",
        poster: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg"
    },
    {
        id: 157336,
        title: "Interstellar",
        year: "2014",
        rating: "8.4",
        type: "movie",
        poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
    },
    {
        id: 550,
        title: "Fight Club",
        year: "1999",
        rating: "8.4",
        type: "movie",
        poster: "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg"
    }
];

const mockTvShows = [
    {
        id: 1399,
        title: "Game of Thrones",
        year: "2011",
        rating: "8.4",
        type: "tv",
        season: 1,
        episode: 1,
        poster: "https://image.tmdb.org/t/p/w500/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg"
    },
    {
        id: 94997,
        title: "House of the Dragon",
        year: "2022",
        rating: "8.4",
        type: "tv",
        season: 1,
        episode: 1,
        poster: "https://image.tmdb.org/t/p/w500/7QVsGidxcQGBBqHXCGKkLzcg3o9.jpg"
    },
    {
        id: 66732,
        title: "Stranger Things",
        year: "2016",
        rating: "8.6",
        type: "tv",
        season: 1,
        episode: 1,
        poster: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8mOckBebq.jpg"
    },
    {
        id: 100088,
        title: "The Last of Us",
        year: "2023",
        rating: "8.6",
        type: "tv",
        season: 1,
        episode: 1,
        poster: "https://image.tmdb.org/t/p/w500/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg"
    },
    {
        id: 119051,
        title: "Wednesday",
        year: "2022",
        rating: "8.5",
        type: "tv",
        season: 1,
        episode: 1,
        poster: "https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczY0j.jpg"
    },
    {
        id: 1396,
        title: "Breaking Bad",
        year: "2008",
        rating: "8.9",
        type: "tv",
        season: 1,
        episode: 1,
        poster: "https://image.tmdb.org/t/p/w500/3xnWaLQjelJDDF7LT1WBo6f4BRe.jpg"
    },
    {
        id: 60625,
        title: "Rick and Morty",
        year: "2013",
        rating: "8.7",
        type: "tv",
        season: 1,
        episode: 1,
        poster: "https://image.tmdb.org/t/p/w500/cvhNj9eoRCElDwvIXBgvRoTvZ44.jpg"
    },
    {
        id: 1402,
        title: "The Walking Dead",
        year: "2010",
        rating: "8.1",
        type: "tv",
        season: 1,
        episode: 1,
        poster: "https://image.tmdb.org/t/p/w500/xf9wuDcqlUPTXNdGNUVGLhNspM3.jpg"
    }
];

// Initialize UI
document.addEventListener('DOMContentLoaded', () => {
    renderGrid(mockMovies, 'moviesGrid');
    renderGrid(mockTvShows, 'tvGrid');

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        
        const filteredMovies = mockMovies.filter(m => m.title.toLowerCase().includes(query));
        const filteredTv = mockTvShows.filter(m => m.title.toLowerCase().includes(query));
        
        renderGrid(filteredMovies, 'moviesGrid');
        renderGrid(filteredTv, 'tvGrid');
    });

    // Hero Watch Button
    const heroBtn = document.getElementById('heroWatchBtn');
    heroBtn.addEventListener('click', () => {
        openPlayer(heroBtn.dataset.id, heroBtn.dataset.type);
    });

    // Close Modal
    const modal = document.getElementById('videoModal');
    const closeBtn = document.getElementById('closeModalBtn');
    const iframe = document.getElementById('videoPlayer');

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
        iframe.src = ''; // Stop video playback
    });

    // Close modal on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            iframe.src = '';
        }
    });

    // Logo click refreshes
    document.querySelector('.logo').addEventListener('click', () => {
        window.location.reload();
    });
});

function renderGrid(items, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';

    if (items.length === 0) {
        container.innerHTML = '<p style="color: var(--text-muted); grid-column: 1/-1;">No results found.</p>';
        return;
    }

    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${item.poster}" alt="${item.title}" class="card-img" loading="lazy">
                <div class="card-overlay">
                    <i class="fa-solid fa-play play-icon"></i>
                </div>
            </div>
            <div class="card-info">
                <h3 class="card-title">${item.title}</h3>
                <div class="card-meta">
                    <span>${item.year}</span>
                    <span><i class="fa-solid fa-star rating"></i> ${item.rating}</span>
                </div>
            </div>
        `;

        card.addEventListener('click', () => {
            openPlayer(item.id, item.type, item.season, item.episode);
        });

        container.appendChild(card);
    });
}

function openPlayer(id, type, season = 1, episode = 1) {
    const modal = document.getElementById('videoModal');
    const iframe = document.getElementById('videoPlayer');
    
    // VidKing API URL Construction based on official documentation
    // Accent color without hashtag
    const colorHex = '9d4edd'; 
    let url = '';
    
    if (type === 'movie') {
        url = 'https://www.vidking.net/embed/movie/' + id + '?color=' + colorHex + '&autoPlay=true';
    } else if (type === 'tv') {
        url = 'https://www.vidking.net/embed/tv/' + id + '/' + season + '/' + episode + '?color=' + colorHex + '&autoPlay=true&nextEpisode=true&episodeSelector=true';
    }

    iframe.src = url;
    modal.classList.add('active');
}
