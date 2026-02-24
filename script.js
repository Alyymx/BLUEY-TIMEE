// Bluey episode videos (official YouTube - Bluey Official Channel)
const blueyVideos = [
    { id: 'Q73E0G4YkDs', title: 'Time For Family Fun!' },
    { id: 'FFk0FIvyTxQ', title: 'Indoor Adventures with Bluey' },
    { id: 'lbRg3Uo_HnI', title: 'Bingo at the Movies' },
    { id: 'gvaeBYeN70g', title: 'Unicorse' },
    { id: 'AMppfY8aF6M', title: 'Bluey Seasons 1-3 Full Episodes' },
    { id: '8Z7OzKE1eP8', title: 'Best of Bluey - 2 Hours' },
];

// Bluey images (thumbnails from official videos + character art)
const blueyImages = [
    { url: 'https://img.youtube.com/vi/Q73E0G4YkDs/maxresdefault.jpg', title: 'Bluey Family Fun' },
    { url: 'https://img.youtube.com/vi/FFk0FIvyTxQ/maxresdefault.jpg', title: 'Indoor Adventures' },
    { url: 'https://img.youtube.com/vi/lbRg3Uo_HnI/maxresdefault.jpg', title: 'Bingo at the Movies' },
    { url: 'https://img.youtube.com/vi/gvaeBYeN70g/maxresdefault.jpg', title: 'Unicorse' },
    { url: 'https://img.youtube.com/vi/AMppfY8aF6M/maxresdefault.jpg', title: 'Bluey Episodes' },
    { url: 'https://img.youtube.com/vi/8Z7OzKE1eP8/maxresdefault.jpg', title: 'Best of Bluey' },
];

let clickCount = 0;

function createVideoCard(videoId, title) {
    const origin = window.location.origin || 'https://localhost';
    const params = new URLSearchParams({ autoplay: 0, rel: 0 });
    if (origin && origin !== 'null') params.set('origin', origin);
    const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?${params}`;
    const card = document.createElement('div');
    card.className = 'content-card video-card';
    card.innerHTML = `
        <iframe 
            src="${embedUrl}"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowfullscreen
            referrerpolicy="strict-origin-when-cross-origin">
        </iframe>
        <div class="title">${title} <span class="click-badge">Click #${clickCount}</span></div>
    `;
    return card;
}

function createImageCard(url, title) {
    const card = document.createElement('div');
    card.className = 'content-card image-card';
    card.innerHTML = `
        <img src="${url}" alt="${title}" onerror="this.src='https://img.youtube.com/vi/Q73E0G4YkDs/hqdefault.jpg'">
        <div class="title">${title} <span class="click-badge">Click #${clickCount}</span></div>
    `;
    return card;
}

function handleClick(event) {
    clickCount++;
    const container = document.getElementById('video-container');
    let card;
    // Alternate between video and image each click
    if (clickCount % 2 === 1) {
        const video = blueyVideos[(Math.floor(clickCount / 2)) % blueyVideos.length];
        card = createVideoCard(video.id, video.title);
    } else {
        const img = blueyImages[(Math.floor(clickCount / 2) - 1) % blueyImages.length];
        card = createImageCard(img.url, img.title);
    }
    container.appendChild(card);
    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Click anywhere on the page
document.body.addEventListener('click', handleClick);
// Don't add new content when clicking on a card (so you can use the video player)
document.getElementById('video-container').addEventListener('click', (e) => {
    if (e.target.closest('.content-card')) e.stopPropagation();
});
