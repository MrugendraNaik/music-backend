// ====================== General Page Animations & Interactions ======================
function createParticle() {
  const particle = document.createElement('div');
  particle.className = 'particle';
  particle.style.left = Math.random() * 100 + '%';
  particle.style.top = Math.random() * 100 + '%';
  particle.style.animationDelay = Math.random() * 6 + 's';
  particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
  const container = document.getElementById('particles');
  if (container) {
    container.appendChild(particle);
    setTimeout(() => particle.remove(), 6000);
  }
}
setInterval(createParticle, 1000);

// ====================== Content Section & Modal Navigation ======================
const discoveryOptions = document.querySelector('.discovery-options');
const contentSections = document.querySelectorAll('.content-section');
const backButtons = document.querySelectorAll('.back-btn');

// Artist Modal Variables
const artistModal = document.getElementById('artistModal');
const artistModalCloseBtn = artistModal ? artistModal.querySelector('.modal-close') : null;
const artistsCardBtn = document.getElementById('artistsCardBtn');

// Trending Modal Variables
const trendingModal = document.getElementById('trendingModal');
const trendingModalCloseBtn = trendingModal ? trendingModal.querySelector('.modal-close') : null;

// Personalize / Recommendations Modal
const personalizeModal = document.getElementById('personalizeModal');
const personalizeModalCloseBtn = personalizeModal ? personalizeModal.querySelector('.modal-close') : null;
const genreGrid = personalizeModal ? personalizeModal.querySelector('.genre-grid') : null;
const getRecommendationsBtn = document.getElementById('getRecommendationsBtn');
const genreSelectionDiv = document.getElementById('genreSelection');
const recommendationsResultDiv = document.getElementById('recommendationsResult');

// Handle options grid clicks
function handleOptionClick(option) {
  if (option === 'exclusives') {
    if (discoveryOptions) discoveryOptions.style.display = 'none';
    const contentToShow = document.getElementById(option + '-content');
    if (contentToShow) contentToShow.style.display = 'block';
  }
  if (option === 'trending') {
    if (trendingModal) trendingModal.style.display = 'flex';
    fetchTrendingTracks();
  }
  if (option === 'personalize') {
    selectedGenres = [];
    if (recommendationsResultDiv) recommendationsResultDiv.style.display = 'none';
    if (genreSelectionDiv) genreSelectionDiv.style.display = 'block';
    populateGenreGrid();
    if (getRecommendationsBtn) getRecommendationsBtn.disabled = true;
    if (personalizeModal) personalizeModal.style.display = 'flex';
  }
}

// Back buttons return to discovery grid
function showDiscoveryOptions() {
  contentSections.forEach(section => (section.style.display = 'none'));
  if (discoveryOptions) discoveryOptions.style.display = 'grid';
}
backButtons.forEach(button => button.addEventListener('click', showDiscoveryOptions));

// ====================== Mobile Menu ======================
const mobileMenu = document.querySelector('.mobile-menu');
if (mobileMenu) {
  mobileMenu.addEventListener('click', () => {
    const navList = document.querySelector('nav ul');
    if (navList) navList.classList.toggle('show');
  });
}

// ====================== Scroll Reveal ======================
const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll('.option-card').forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(30px)';
  card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  revealObserver.observe(card);
});

// ====================== FAQ Toggle ======================
document.querySelectorAll('.faq-question').forEach(question => {
  question.addEventListener('click', () => {
    const faqItem = question.parentElement;
    const isActive = faqItem.classList.contains('active');
    document.querySelectorAll('.faq-item').forEach(item => item.classList.remove('active'));
    if (!isActive) faqItem.classList.add('active');
  });
});

// ====================== Artist Modal Logic ======================
const artistSearchInput = document.getElementById('artistSearchInput');
const artistSearchBtn = document.getElementById('artistSearchBtn');

const fetchArtistData = async (artistName) => {
  try {
    // STEP 1: Get artist data from MusicBrainz
    const fetchOptions = { headers: { 'User-Agent': 'EchoRaga/1.0 ( hello@echoraga.com )' } };
    const mbSearchUrl = `https://musicbrainz.org/ws/2/artist/?query=artist:${encodeURIComponent(artistName)}&fmt=json`;
    const mbRes = await fetch(mbSearchUrl, fetchOptions);
    const mbData = await mbRes.json();
    if (!mbData.artists || mbData.artists.length === 0) {
      alert('Artist not found!');
      return null;
    }

    const artist = mbData.artists[0];
    const officialName = artist.name;

    // STEP 2: Try to get an image from Wikipedia
    let artistImage = 'https://via.placeholder.com/120/1a1a2e/ff1493?text=EchoRaga';
    const wikiApiUrl = `https://en.wikipedia.org/w/api.php?action=query&format=json&prop=pageimages&pithumbsize=200&titles=${encodeURIComponent(
      officialName
    )}&origin=*`;

    const wikiRes = await fetch(wikiApiUrl);
    const wikiData = await wikiRes.json();
    const pages = wikiData?.query?.pages || {};
    const page = Object.values(pages)[0];
    if (page?.thumbnail?.source) artistImage = page.thumbnail.source;

    // STEP 3: Top tracks (MusicBrainz recordings)
    const tracksUrl = `https://musicbrainz.org/ws/2/artist/${artist.id}?inc=recordings&fmt=json`;
    const tracksRes = await fetch(tracksUrl, fetchOptions);
    const tracksData = await tracksRes.json();
    const topTracks = (tracksData.recordings || [])
      .slice(0, 5)
      .map(t => ({
        name: t.title,
        duration: t.length ? new Date(t.length).toISOString().substr(14, 5) : '?:??'
      }));

    // STEP 4: Return combined object
    return {
      name: officialName,
      image: artistImage,
      listeners: artist.disambiguation || `From ${artist.country || 'N/A'}`,
      bio: `An artist from ${artist.country || 'an unknown location'}.`,
      topTracks
    };
  } catch (error) {
    console.error('Error fetching artist data:', error);
    alert('Failed to fetch data.');
    return null;
  }
};

const updateModalContent = (artist) => {
  if (!artistModal) return;
  const modalContent = artistModal.querySelector('.modal-content');
  if (!modalContent) return;

  const nameEl = modalContent.querySelector('.modal-artist-name');
  const imgEl = modalContent.querySelector('.modal-artist-image');
  const statsEl = modalContent.querySelector('.modal-artist-stats');
  const bioEl = modalContent.querySelector('.modal-artist-bio');
  const tracksEl = modalContent.querySelector('.modal-top-tracks');

  if (nameEl) nameEl.textContent = artist.name;
  if (imgEl) imgEl.src = artist.image;
  if (statsEl) statsEl.innerHTML = `<span>${artist.listeners}</span>`;
  if (bioEl) bioEl.textContent = artist.bio;

  if (tracksEl) {
    tracksEl.innerHTML = '';
    artist.topTracks.forEach((track, i) => {
      const li = document.createElement('li');
      const link = document.createElement('a');
      // use a neutral search redirect for the track
      link.href = `https://www.youtube.com/results?search_query=${encodeURIComponent(artist.name + ' ' + track.name)}`;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.style.cssText = 'text-decoration:none; color:inherit;';
      link.innerHTML = `<span>${i + 1}.</span> ${track.name} <span class="track-duration">${track.duration}</span>`;
      li.appendChild(link);
      tracksEl.appendChild(li);
    });
  }
};

// Open/close artist modal
if (artistsCardBtn && artistModal) {
  artistsCardBtn.addEventListener('click', () => (artistModal.style.display = 'flex'));
}
if (artistModal && artistModalCloseBtn) {
  artistModalCloseBtn.addEventListener('click', () => (artistModal.style.display = 'none'));
  artistModal.addEventListener('click', (e) => { if (e.target === artistModal) artistModal.style.display = 'none'; });
}
if (artistSearchBtn && artistSearchInput) {
  artistSearchBtn.addEventListener('click', async () => {
    const query = artistSearchInput.value.trim();
    if (!query) return;
    const nameEl = artistModal?.querySelector('.modal-artist-name');
    if (nameEl) nameEl.textContent = 'Searching...';
    const artist = await fetchArtistData(query);
    if (artist) updateModalContent(artist);
  });
  artistSearchInput.addEventListener('keyup', (e) => { if (e.key === 'Enter') artistSearchBtn.click(); });
}

// ====================== Trending Modal Logic (YouTube) ======================
const YOUTUBE_API_KEY = 'AIzaSyBucDGKKY87jg6mM4kWo_WZglqDg5KmqWc';

const fetchTrendingTracks = async () => {
  if (!trendingModal) return;
  const trendingList = trendingModal.querySelector('.trending-list');
  if (!trendingList) return;

  trendingList.innerHTML = '<li style="text-align: center; color: #fff;">Loading...</li>';
  if (!YOUTUBE_API_KEY || YOUTUBE_API_KEY === 'YOUR_API_KEY_HERE') {
    trendingList.innerHTML = `<li style="text-align: center; color: #ff82ab;">Please add a valid YouTube API key in discover.js</li>`;
    return;
  }

  const url = `https://www.googleapis.com/youtube/v3/videos?part=snippet&chart=mostPopular&regionCode=IN&videoCategoryId=10&key=${YOUTUBE_API_KEY}&maxResults=20`;
  try {
    const res = await fetch(url);
    const data = await res.json();
    if (!data.items) throw new Error(data.error?.message || 'API error');
    trendingList.innerHTML = '';
    data.items.forEach(video => {
      const li = document.createElement('li');
      li.className = 'trending-item';

      // Use a CORS-friendly image proxy
      const thumbnailUrl = `https://images.weserv.nl/?url=${encodeURIComponent(video.snippet.thumbnails.default.url)}`;

      const link = document.createElement('a');
      link.href = `https://www.youtube.com/watch?v=${video.id}`;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className = 'trending-item-link';
      link.innerHTML = `
        <img src="${thumbnailUrl}" alt="Video thumbnail" class="trending-thumbnail">
        <div class="trending-info">
          <div class="trending-title">${video.snippet.title}</div>
          <div class="trending-artist">${video.snippet.channelTitle}</div>
        </div>`;
      li.appendChild(link);
      trendingList.appendChild(li);
    });
  } catch (error) {
    console.error('Error fetching trending videos:', error);
    trendingList.innerHTML = `<li style="text-align: center; color: #ff82ab;">Failed to load trending videos. The API key might be invalid or restricted.</li>`;
  }
};

if (trendingModal && trendingModalCloseBtn) {
  trendingModalCloseBtn.addEventListener('click', () => (trendingModal.style.display = 'none'));
  trendingModal.addEventListener('click', (e) => { if (e.target === trendingModal) trendingModal.style.display = 'none'; });
}

// ====================== Personalize / Genres → Backend Recommendations ======================

// Available genres / tags for selection
const availableGenres = ["pop", "k-pop", "hip-hop", "rock", "dance", "electronic", "r-n-b", "indie", "folk", "metal", "classical", "jazz"];
let selectedGenres = [];

// Build clickable genre tags
const populateGenreGrid = () => {
  if (!genreGrid) return;
  genreGrid.innerHTML = '';
  availableGenres.forEach(genre => {
    const tag = document.createElement('div');
    tag.className = 'genre-tag';
    tag.textContent = genre.replace('-', ' ');
    tag.dataset.genre = genre;
    tag.addEventListener('click', () => {
      if (selectedGenres.includes(genre)) {
        // Deselect
        selectedGenres = selectedGenres.filter(g => g !== genre);
        tag.classList.remove('selected');
      } else if (selectedGenres.length < 3) {
        // Select (max 3)
        selectedGenres.push(genre);
        tag.classList.add('selected');
      }
      if (getRecommendationsBtn) getRecommendationsBtn.disabled = selectedGenres.length === 0;
    });
    genreGrid.appendChild(tag);
  });
};

// Fetch recommendations from YOUR backend and log genre history
const fetchRecommendations = async () => {
  if (selectedGenres.length === 0) return;
  if (!recommendationsResultDiv) return;

  const list = recommendationsResultDiv.querySelector('.trending-list');
  if (list) list.innerHTML = '<li style="text-align: center; color: #fff;">Generating your playlist...</li>';

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  // 1) Log genre selections to backend (history)
  if (user.userId) {
    selectedGenres.forEach(g => {
      fetch('http://localhost:4000/api/history/genre', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.userId, genre: g })
      }).catch(() => {});
    });
  }

  // 2) Fetch recommendations from backend
  try {
    const res = await fetch(
      `http://localhost:4000/api/recommend?userId=${encodeURIComponent(user.userId || '')}&genres=${encodeURIComponent(selectedGenres.join(','))}`
    );
    const { preferredGenre, songs } = await res.json();

    if (list) list.innerHTML = '';

    (songs || []).forEach(track => {
      const li = document.createElement('li');
      li.className = 'trending-item';

      const thumb = track.image || 'https://via.placeholder.com/80x60';
      const href = track.url || '#';

      li.innerHTML = `
        <a class="trending-item-link" href="${href}" target="_blank" rel="noopener noreferrer">
          <img src="${thumb}" class="trending-thumbnail" alt="cover">
          <div class="trending-info">
            <div class="trending-title">${track.title}</div>
            <div class="trending-artist">${track.artist}</div>
          </div>
        </a>
      `;

      // (Optional) If you later add play logging:
      // li.addEventListener('click', () => {
      //   if (user.userId && track._id) {
      //     fetch('http://localhost:4000/api/history/play', {
      //       method: 'POST',
      //       headers: { 'Content-Type': 'application/json' },
      //       body: JSON.stringify({ userId: user.userId, songId: track._id })
      //     }).catch(() => {});
      //   }
      // });

      if (list) list.appendChild(li);
    });

    if (genreSelectionDiv) genreSelectionDiv.style.display = 'none';
    recommendationsResultDiv.style.display = 'block';
  } catch (err) {
    console.error(err);
    if (list) list.innerHTML = `<li style="text-align: center; color: #ff82ab;">Failed to fetch from backend.</li>`;
  }
};

// Hook up modal close for personalize
if (personalizeModal && personalizeModalCloseBtn) {
  personalizeModalCloseBtn.addEventListener('click', () => (personalizeModal.style.display = 'none'));
  personalizeModal.addEventListener('click', (e) => { if (e.target === personalizeModal) personalizeModal.style.display = 'none'; });
}

// "Get Recommendations" button
if (getRecommendationsBtn) getRecommendationsBtn.addEventListener('click', fetchRecommendations);

// ====================== (Optional) expose handleOptionClick globally if used inline ======================
window.handleOptionClick = handleOptionClick;
