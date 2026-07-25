const platforms = [
    {
        name: 'Figma',
        icon: 'fas fa-pen-nib',
        category: 'Design',
        description: 'Collaborative design tool for UI/UX design, prototyping, and more.',
        link: 'https://figma.com'
    },
    {
        name: 'Canva',
        icon: 'fas fa-image',
        category: 'Design',
        description: 'Create stunning graphics, presentations, and social media posts.',
        link: 'https://canva.com'
    },
    {
        name: 'Pixlr',
        icon: 'fas fa-edit',
        category: 'Design',
        description: 'Online image editor for photo editing and graphic design.',
        link: 'https://pixlr.com'
    },
    {
        name: 'GIMP',
        icon: 'fas fa-palette',
        category: 'Design',
        description: 'Free and open-source image editor, alternative to Photoshop.',
        link: 'https://gimp.org'
    },
    {
        name: 'Netlify',
        icon: 'fas fa-globe',
        category: 'Hosting',
        description: 'Fast and easy static site hosting with continuous deployment.',
        link: 'https://netlify.com'
    },
    {
        name: 'Vercel',
        icon: 'fas fa-bolt',
        category: 'Hosting',
        description: 'Deploy modern web applications with zero configuration.',
        link: 'https://vercel.com'
    },
    {
        name: 'GitHub Pages',
        icon: 'fas fa-book',
        category: 'Hosting',
        description: 'Host static sites directly from GitHub repositories.',
        link: 'https://pages.github.com'
    },
    {
        name: 'Firebase',
        icon: 'fas fa-fire',
        category: 'Hosting',
        description: 'Backend-as-a-service platform by Google with free tier.',
        link: 'https://firebase.google.com'
    },
    {
        name: 'Heroku',
        icon: 'fas fa-server',
        category: 'Hosting',
        description: 'Platform-as-a-service for deploying web apps and APIs.',
        link: 'https://heroku.com'
    },
    {
        name: 'GitHub',
        icon: 'fab fa-github',
        category: 'Coding',
        description: 'Version control and collaboration platform for developers.',
        link: 'https://github.com'
    },
    {
        name: 'GitLab',
        icon: 'fab fa-gitlab',
        category: 'Coding',
        description: 'DevOps platform with free tier and CI/CD pipelines.',
        link: 'https://gitlab.com'
    },
    {
        name: 'VS Code',
        icon: 'fas fa-code',
        category: 'Coding',
        description: 'Free and powerful code editor by Microsoft.',
        link: 'https://code.visualstudio.com'
    },
    {
        name: 'CodePen',
        icon: 'fab fa-codepen',
        category: 'Coding',
        description: 'Online editor for HTML, CSS, and JavaScript with sharing.',
        link: 'https://codepen.io'
    },
    {
        name: 'Replit',
        icon: 'fas fa-terminal',
        category: 'Coding',
        description: 'Online IDE supporting 50+ programming languages.',
        link: 'https://replit.com'
    },
    {
        name: 'Google Drive',
        icon: 'fas fa-cloud',
        category: 'Productivity',
        description: 'Cloud storage and suite of productivity apps.',
        link: 'https://drive.google.com'
    },
    {
        name: 'Notion',
        icon: 'fas fa-clipboard-list',
        category: 'Productivity',
        description: 'All-in-one workspace for notes, docs, and project management.',
        link: 'https://notion.so'
    },
    {
        name: 'Trello',
        icon: 'fas fa-th',
        category: 'Productivity',
        description: 'Kanban-style project management and task tracking.',
        link: 'https://trello.com'
    },
    {
        name: 'Asana',
        icon: 'fas fa-tasks',
        category: 'Productivity',
        description: 'Project management tool for teams with free tier.',
        link: 'https://asana.com'
    },
    {
        name: 'Codecademy',
        icon: 'fas fa-graduation-cap',
        category: 'Learning',
        description: 'Interactive coding courses and tutorials.',
        link: 'https://codecademy.com'
    },
    {
        name: 'freeCodeCamp',
        icon: 'fas fa-book-open',
        category: 'Learning',
        description: 'Free coding bootcamp and tutorials by community.',
        link: 'https://freecodecamp.org'
    },
    {
        name: 'Khan Academy',
        icon: 'fas fa-brain',
        category: 'Learning',
        description: 'Free educational videos and exercises on various topics.',
        link: 'https://khanacademy.org'
    },
    {
        name: 'Unsplash',
        icon: 'fas fa-camera',
        category: 'Graphics',
        description: 'Free high-quality stock photos and images.',
        link: 'https://unsplash.com'
    },
    {
        name: 'Pexels',
        icon: 'fas fa-film',
        category: 'Graphics',
        description: 'Free stock photos and videos for personal and commercial use.',
        link: 'https://pexels.com'
    },
    {
        name: 'Pixabay',
        icon: 'fas fa-image',
        category: 'Graphics',
        description: 'Free images, videos, and music.',
        link: 'https://pixabay.com'
    },
    {
        name: 'Freepik',
        icon: 'fas fa-vector-square',
        category: 'Graphics',
        description: 'Free graphics, vectors, photos, and PSD files.',
        link: 'https://freepik.com'
    },
    {
        name: 'Discord',
        icon: 'fab fa-discord',
        category: 'Communication',
        description: 'Voice, video, and text chat platform for communities.',
        link: 'https://discord.com'
    },
    {
        name: 'Slack',
        icon: 'fab fa-slack',
        category: 'Communication',
        description: 'Team messaging and collaboration platform.',
        link: 'https://slack.com'
    },
    {
        name: 'Zoom',
        icon: 'fas fa-video',
        category: 'Communication',
        description: 'Video conferencing and meeting platform.',
        link: 'https://zoom.us'
    },
    {
        name: 'Google Analytics',
        icon: 'fas fa-chart-line',
        category: 'Analytics',
        description: 'Website traffic analysis and user behavior tracking.',
        link: 'https://analytics.google.com'
    },
    {
        name: 'Google Search Console',
        icon: 'fas fa-search',
        category: 'Analytics',
        description: 'Monitor and optimize website performance in search results.',
        link: 'https://search.google.com/search-console'
    },
    {
        name: 'Google Forms',
        icon: 'fas fa-wpforms',
        category: 'Forms',
        description: 'Create surveys, quizzes, and forms easily.',
        link: 'https://forms.google.com'
    },
    {
        name: 'Typeform',
        icon: 'fas fa-question-circle',
        category: 'Forms',
        description: 'Beautiful forms and surveys with analytics.',
        link: 'https://typeform.com'
    }
];

const searchInput = document.getElementById('searchInput');
const platformsContainer = document.getElementById('platformsContainer');
const noResults = document.getElementById('noResults');
const categoryFilter = document.getElementById('categoryFilter');

let favorites = JSON.parse(localStorage.getItem('favoritesPlatforms')) || [];
const categories = [...new Set(platforms.map(p => p.category))].sort();

const allBtn = document.createElement('button');
allBtn.className = 'filter-btn active';
allBtn.textContent = 'All';
allBtn.onclick = (event) => filterByCategory('All', event.currentTarget);
categoryFilter.appendChild(allBtn);

categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'filter-btn';
    btn.textContent = cat;
    btn.onclick = (event) => filterByCategory(cat, event.currentTarget);
    categoryFilter.appendChild(btn);
});

let activeCategory = 'All';

function filterByCategory(category, clickedButton) {
    activeCategory = category;
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    clickedButton.classList.add('active');
    searchInput.value = '';
    renderPlatforms();
}

function toggleFavorite(platformName) {
    if (favorites.includes(platformName)) {
        favorites = favorites.filter(f => f !== platformName);
    } else {
        favorites.push(platformName);
    }
    localStorage.setItem('favoritesPlatforms', JSON.stringify(favorites));
    updateStats();
    renderPlatforms();
}

function copyToClipboard(text, button) {
    navigator.clipboard.writeText(text).then(() => {
        button.textContent = '✓ Copied!';
        button.classList.add('copied');
        setTimeout(() => {
            button.textContent = 'Copy Link';
            button.classList.remove('copied');
        }, 2000);
    });
}

function renderPlatforms(searchTerm = '') {
    platformsContainer.innerHTML = '';

    let filtered = platforms;

    if (activeCategory !== 'All') {
        filtered = filtered.filter(p => p.category === activeCategory);
    }

    if (searchTerm) {
        filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.category.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

    if (filtered.length === 0) {
        noResults.classList.remove('hidden');
        return;
    }

    noResults.classList.add('hidden');

    filtered.forEach((platform, index) => {
        const card = document.createElement('div');
        card.className = 'platform-card fade-in';
        card.style.animationDelay = `${index * 0.05}s`;
        const isFavorite = favorites.includes(platform.name);
        card.innerHTML = `
            <div class="card-header">
                <div class="card-icon"><i class="${platform.icon}"></i></div>
                <button class="favorite-btn ${isFavorite ? 'active' : ''}" onclick="toggleFavorite('${platform.name}')" title="Add to favorites">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
            <span class="card-category">${platform.category}</span>
            <h3>${platform.name}</h3>
            <p>${platform.description}</p>
            <div style="display: flex; gap: 10px;">
                <a href="${platform.link}" target="_blank" class="platform-link" style="flex: 1;">Visit Platform</a>
                <button class="copy-btn" onclick="copyToClipboard('${platform.link}', this)">Copy Link</button>
            </div>
        `;
        platformsContainer.appendChild(card);
    });
}

function updateStats() {
    const totalPlatforms = platforms.length;
    const totalCategories = categories.length;
    const favoriteCount = favorites.length;

    animateCounter('totalPlatforms', totalPlatforms);
    animateCounter('totalCategories', totalCategories);
    animateCounter('favoriteCount', favoriteCount);
}

function animateCounter(elementId, target) {
    const element = document.getElementById(elementId);
    let current = 0;
    const increment = Math.ceil(target / 20);
    const interval = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(interval);
        }
        element.textContent = current;
    }, 30);
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        searchInput.value = '';
        renderPlatforms();
    }
});

searchInput.addEventListener('input', (e) => {
    renderPlatforms(e.target.value);
});

renderPlatforms();
updateStats();
