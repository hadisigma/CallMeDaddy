// Game data
const games = [
    {
        id: 'truth-dare',
        title: 'Truth or Dare',
        color: 'linear-gradient(135deg, #a855f7, #6366f1)',
        description: 'Classic party game with a twist',
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`
    },
    {
        id: 'most-likely',
        title: 'Most Likely To',
        color: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
        description: 'Vote on who fits each statement',
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`
    },
    {
        id: 'charades',
        title: 'Charades',
        color: 'linear-gradient(135deg, #f59e0b, #ea580c)',
        description: 'Act it out, guess the word',
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>`
    },
    {
        id: 'would-rather',
        title: 'Would You Rather',
        color: 'linear-gradient(135deg, #10b981, #059669)',
        description: 'Make impossible choices together',
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`
    },
    {
        id: 'never-have',
        title: 'Never Have I Ever',
        color: 'linear-gradient(135deg, #8b5cf6, #a855f7)',
        description: 'Reveal secrets and share stories',
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
    },
    {
        id: 'two-truths',
        title: 'Two Truths One Lie',
        color: 'linear-gradient(135deg, #14b8a6, #06b6d4)',
        description: 'Spot the lie in three statements',
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21 15-3-3h-3a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h4c.6 0 1 .4 1 1v11Z"/><path d="m14 15-3-3H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h4c.6 0 1 .4 1 1v11Z"/></svg>`
    },
    {
        id: 'categories',
        title: 'Categories',
        color: 'linear-gradient(135deg, #ef4444, #f43f5e)',
        description: 'Name things fast before time runs out',
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`
    },
    {
        id: 'story-time',
        title: 'Story Builder',
        color: 'linear-gradient(135deg, #6366f1, #3b82f6)',
        description: 'Create hilarious stories together',
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21 15-3-3h-3a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h4c.6 0 1 .4 1 1v11Z"/></svg>`
    },
    {
        id: 'hot-seat',
        title: 'Hot Seat',
        color: 'linear-gradient(135deg, #f97316, #dc2626)',
        description: 'Answer rapid-fire questions',
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`
    },
    {
        id: 'trivia',
        title: 'Trivia Battle',
        color: 'linear-gradient(135deg, #eab308, #f59e0b)',
        description: 'Test your knowledge against friends',
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`
    }
];

// Load games into grid
function loadGames() {
    const grid = document.getElementById('games-grid');
    games.forEach((game, index) => {
        const card = document.createElement('div');
        card.className = 'game-card';
        card.style.animationDelay = `${index * 0.1}s`;
        card.onclick = () => showGameInfo(game.id);
        
        card.innerHTML = `
            <div class="game-icon" style="background: ${game.color}">
                ${game.icon}
            </div>
            <h3>${game.title}</h3>
            <p>${game.description}</p>
        `;
        
        grid.appendChild(card);
    });
}

// View management
function showView(viewId) {
    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });
    document.getElementById(viewId).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showHome() {
    showView('home-view');
}

function showGameInfo(gameId) {
    const game = gameId === 'impostor' 
        ? { id: 'impostor', title: 'Impostor', color: 'linear-gradient(135deg, #f43f5e, #ec4899)' }
        : games.find(g => g.id === gameId);
    
    const content = document.getElementById('game-info-content');
    
    if (gameId === 'impostor') {
        content.innerHTML = `
            <div class="game-info-header">
                <h2 class="game-info-title" style="background: ${game.color}; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">
                    Impostor: The Ultimate Social Deduction Game
                </h2>
            </div>
            
            <div class="game-info-card">
                <p style="font-size: 1.125rem; color: #374151; line-height: 1.75; margin-bottom: 2rem;">
                    Impostor is an electrifying social deduction word game that brings friends together for intense moments of suspicion, strategy, and hilarious revelations. Perfect for parties, game nights, and any gathering where you want to test how well you really know your friends.
                </p>

                <div style="background: linear-gradient(135deg, #fef2f2, #fce7f3); border-radius: 1rem; padding: 1.5rem; border: 1px solid #fecdd3; margin-bottom: 2rem;">
                    <h3 style="font-size: 1.5rem; color: #1f2937; margin-bottom: 1rem;">How to Play Impostor</h3>
                    
                    <div style="margin-bottom: 1.5rem;">
                        <div style="display: flex; gap: 1rem; margin-bottom: 1rem;">
                            <div style="width: 2rem; height: 2rem; background: linear-gradient(135deg, #f43f5e, #ec4899); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: 700; flex-shrink: 0;">1</div>
                            <div>
                                <h4 style="font-weight: 600; margin-bottom: 0.25rem;">Game Setup</h4>
                                <p style="color: #4b5563; font-size: 0.875rem;">Gather 3-12 players and choose a category (Animals, Food, Countries, Movies, Sports, or Professions). The game randomly selects a secret word from your chosen category and designates one player as the impostor.</p>
                            </div>
                        </div>
                        
                        <div style="display: flex; gap: 1rem; margin-bottom: 1rem;">
                            <div style="width: 2rem; height: 2rem; background: linear-gradient(135deg, #f43f5e, #ec4899); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: 700; flex-shrink: 0;">2</div>
                            <div>
                                <h4 style="font-weight: 600; margin-bottom: 0.25rem;">Role Assignment</h4>
                                <p style="color: #4b5563; font-size: 0.875rem;">Each player privately views their role on the screen. Most players see the secret word (for example: "Pizza"), but the impostor only sees "IMPOSTOR" - they have no idea what word everyone else knows.</p>
                            </div>
                        </div>
                        
                        <div style="display: flex; gap: 1rem; margin-bottom: 1rem;">
                            <div style="width: 2rem; height: 2rem; background: linear-gradient(135deg, #f43f5e, #ec4899); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: 700; flex-shrink: 0;">3</div>
                            <div>
                                <h4 style="font-weight: 600; margin-bottom: 0.25rem;">Discussion Phase</h4>
                                <p style="color: #4b5563; font-size: 0.875rem;">After everyone knows their role, players discuss and give subtle hints about the word without saying it directly. The impostor tries to blend in by listening carefully and giving vague clues. Watch for suspicious behavior!</p>
                            </div>
                        </div>
                        
                        <div style="display: flex; gap: 1rem; margin-bottom: 1rem;">
                            <div style="width: 2rem; height: 2rem; background: linear-gradient(135deg, #f43f5e, #ec4899); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: 700; flex-shrink: 0;">4</div>
                            <div>
                                <h4 style="font-weight: 600; margin-bottom: 0.25rem;">Voting</h4>
                                <p style="color: #4b5563; font-size: 0.875rem;">Each player votes for who they believe is the impostor. The tension builds as votes are revealed. Will the group correctly identify the impostor, or will the impostor successfully fool everyone?</p>
                            </div>
                        </div>
                        
                        <div style="display: flex; gap: 1rem;">
                            <div style="width: 2rem; height: 2rem; background: linear-gradient(135deg, #f43f5e, #ec4899); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: 700; flex-shrink: 0;">5</div>
                            <div>
                                <h4 style="font-weight: 600; margin-bottom: 0.25rem;">Victory</h4>
                                <p style="color: #4b5563; font-size: 0.875rem;">The regular players win if they correctly identify the impostor. The impostor wins if they avoid detection OR if they can correctly guess the secret word. Multiple paths to victory keep the game exciting!</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div style="background: linear-gradient(135deg, #eff6ff, #dbeafe); border-radius: 1rem; padding: 1.5rem; border: 1px solid #bfdbfe; margin-bottom: 2rem;">
                    <h3 style="font-size: 1.5rem; color: #1f2937; margin-bottom: 1rem;">Pro Tips & Strategy</h3>
                    <div style="color: #4b5563;">
                        <p style="margin-bottom: 0.75rem;"><strong>For Regular Players:</strong> Give specific hints early to establish credibility. Build on previous clues to create a chain that the impostor can't follow. Watch for players who hesitate or seem uncertain.</p>
                        <p style="margin-bottom: 0.75rem;"><strong>For The Impostor:</strong> Listen carefully to the first few hints to identify the category. Give vague clues that could apply to multiple words. Stay confident and don't overthink it!</p>
                        <p><strong>Advanced Tactics:</strong> As a regular player, occasionally give an unexpectedly specific hint to catch the impostor off guard. As the impostor, consider whether guessing the word early is worth the risk.</p>
                    </div>
                </div>

                <div style="text-align: center; padding: 2rem 0;">
                    <p style="font-size: 1.25rem; color: #6b7280; margin-bottom: 1rem;">Ready to find the impostor?</p>
                    <p style="color: #4b5563; margin-bottom: 2rem;">Gather your friends, pick a category, and let the accusations fly. Every game creates memorable moments of suspicion, laughter, and "I knew it was you!" revelations.</p>
                    <button onclick="showImpostorGame()" class="btn-primary" style="max-width: 400px;">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display: inline; vertical-align: middle; margin-right: 0.5rem;">
                            <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
                        </svg>
                        Play Impostor Now
                    </button>
                </div>
            </div>
        `;
    } else {
        const gameInfo = {
            'truth-dare': 'The classic party game reimagined. Choose between revealing honest truths or completing bold dares. Perfect for breaking the ice and creating unforgettable memories with friends.',
            'most-likely': 'Vote on who in your group is most likely to do hilarious or outrageous things. From "Most likely to become famous" to "Most likely to survive a zombie apocalypse" - every question sparks laughter and debate.',
            'charades': 'Act out words and phrases without speaking while your team tries to guess. With categories ranging from movies to actions, this timeless game brings out everyone\'s inner performer.',
            'would-rather': 'Face impossible choices and defend your decisions. Would you rather fight one horse-sized duck or 100 duck-sized horses? These questions lead to hilarious debates and reveal how your friends think.',
            'never-have': 'Share experiences and discover surprising facts about your friends. Players take turns saying things they\'ve never done - if you have done it, you\'re out for that round. Perfect for getting to know people better.',
            'two-truths': 'Share three statements about yourself - two true, one false. Can your friends spot the lie? This game reveals fascinating stories and tests how well you know each other.',
            'categories': 'Race against the clock to name items in random categories. From "Brands of cereal" to "Countries in Asia," this fast-paced game tests your knowledge and quick thinking.',
            'story-time': 'Create ridiculous stories together, one sentence at a time. Each player adds to the tale, leading to unexpected twists and hilarious narratives that you\'ll remember long after game night.',
            'hot-seat': 'One player faces rapid-fire questions from the group. Answer quickly and honestly - hesitation means you\'re out! This high-energy game keeps everyone on their toes.',
            'trivia': 'Test your knowledge across multiple categories. From pop culture to history, science to sports - who will emerge as the ultimate trivia champion?'
        };
        
        content.innerHTML = `
            <div class="game-info-header">
                <h2 class="game-info-title" style="background: ${game.color}; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">
                    ${game.title}
                </h2>
            </div>
            <div class="game-info-card">
                <p style="font-size: 1.125rem; color: #374151; line-height: 1.75;">
                    ${gameInfo[gameId]}
                </p>
            </div>
        `;
    }
    
    showView('game-info-view');
}

function showImpostorGame() {
    initImpostorGame();
    showView('impostor-game-view');
}

// Impostor Game Logic
let impostorState = {
    gamePhase: 'setup',
    players: [''],
    category: '',
    secretWord: '',
    impostorIndex: -1,
    currentPlayerIndex: 0,
    votes: {}
};

const categories = {
    'Animals': ['Elephant', 'Penguin', 'Giraffe', 'Dolphin', 'Tiger', 'Koala', 'Octopus', 'Butterfly', 'Lion', 'Eagle'],
    'Food': ['Pizza', 'Sushi', 'Burger', 'Pasta', 'Tacos', 'Ice Cream', 'Chocolate', 'Coffee', 'Sandwich', 'Cake'],
    'Countries': ['Japan', 'Brazil', 'France', 'Australia', 'Egypt', 'Canada', 'Italy', 'Thailand', 'Spain', 'Mexico'],
    'Movies': ['Titanic', 'Avatar', 'Inception', 'Frozen', 'Joker', 'Gladiator', 'Jaws', 'Shrek', 'Matrix', 'Interstellar'],
    'Sports': ['Soccer', 'Basketball', 'Tennis', 'Swimming', 'Baseball', 'Skiing', 'Golf', 'Boxing', 'Surfing', 'Hockey'],
    'Professions': ['Doctor', 'Teacher', 'Chef', 'Pilot', 'Artist', 'Engineer', 'Musician', 'Architect', 'Lawyer', 'Designer']
};

function initImpostorGame() {
    impostorState = {
        gamePhase: 'setup',
        players: [''],
        category: '',
        secretWord: '',
        impostorIndex: -1,
        currentPlayerIndex: 0,
        votes: {}
    };
    renderImpostorGame();
}

function renderImpostorGame() {
    const container = document.getElementById('impostor-game-content');
    
    if (impostorState.gamePhase === 'setup') {
        container.innerHTML = `
            <div class="impostor-container">
                <div style="text-align: center; margin-bottom: 2rem;">
                    <h2 class="game-title" style="background: linear-gradient(135deg, #f43f5e, #ec4899); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">
                        Impostor Setup
                    </h2>
                    <p class="game-description">
                        One player will be the impostor who doesn't know the secret word. Everyone gives hints, then vote to find the impostor!
                    </p>
                </div>

                <div class="game-card-white">
                    <div class="form-group">
                        <label class="form-label">Players (3-12)</label>
                        <div id="player-inputs"></div>
                        <button class="add-player-btn" onclick="addPlayer()">+ Add Player</button>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Category</label>
                        <div class="category-grid" id="category-grid"></div>
                    </div>

                    <button class="btn-primary" onclick="startImpostorGame()" id="start-btn" disabled>
                        Start Game
                    </button>
                </div>
            </div>
        `;
        
        renderPlayerInputs();
        renderCategories();
        updateStartButton();
    } else if (impostorState.gamePhase === 'reveal') {
        const currentPlayer = impostorState.players[impostorState.currentPlayerIndex];
        const isImpostor = impostorState.currentPlayerIndex === impostorState.impostorIndex;
        
        container.innerHTML = `
            <div class="impostor-container">
                <div class="game-card-white reveal-card">
                    <h3>${currentPlayer}'s Turn</h3>
                    <div class="role-badge ${isImpostor ? 'impostor' : 'player'}">
                        <p class="role-label">${isImpostor ? 'You are the' : 'Your secret word is'}</p>
                        <p class="role-word">${isImpostor ? 'IMPOSTOR' : impostorState.secretWord}</p>
                    </div>
                    <p style="color: #6b7280; margin-bottom: 2rem; font-size: 0.875rem;">
                        ${isImpostor ? 'Listen carefully to the hints and try to figure out the secret word!' : 'Give hints in discussion, but don\'t say the word!'}
                    </p>
                    <button class="btn-secondary" onclick="nextReveal()">
                        ${impostorState.currentPlayerIndex < impostorState.players.length - 1 ? 'Next Player' : 'Start Discussion & Voting'}
                    </button>
                </div>
            </div>
        `;
    } else if (impostorState.gamePhase === 'voting') {
        const currentVoter = impostorState.players[impostorState.currentPlayerIndex];
        
        container.innerHTML = `
            <div class="impostor-container">
                <div class="game-card-white">
                    <h3 style="text-align: center; font-size: 1.5rem; margin-bottom: 1.5rem;">
                        ${currentVoter}, vote for the impostor
                    </h3>
                    <p style="text-align: center; color: #6b7280; margin-bottom: 2rem;">
                        After discussing with everyone, who do you think is the impostor?
                    </p>
                    <div class="voting-grid">
                        ${impostorState.players.map((player, idx) => 
                            idx !== impostorState.currentPlayerIndex 
                                ? `<button class="vote-btn" onclick="submitVote(${idx})">${player}</button>`
                                : ''
                        ).join('')}
                    </div>
                </div>
            </div>
        `;
    } else if (impostorState.gamePhase === 'results') {
        const voteCounts = {};
        Object.values(impostorState.votes).forEach(vote => {
            voteCounts[vote] = (voteCounts[vote] || 0) + 1;
        });
        
        const maxVotes = Math.max(...Object.values(voteCounts));
        const votedOut = Object.keys(voteCounts).find(key => voteCounts[key] === maxVotes);
        const wasImpostor = parseInt(votedOut) === impostorState.impostorIndex;
        
        container.innerHTML = `
            <div class="impostor-container">
                <div class="game-card-white results-card">
                    <h3>Results</h3>
                    <p class="result-text">The impostor was:</p>
                    <p class="impostor-name">${impostorState.players[impostorState.impostorIndex]}</p>
                    <p class="secret-word">Secret word: <strong>${impostorState.secretWord}</strong></p>
                    
                    <div style="background: ${wasImpostor ? 'linear-gradient(135deg, #d1fae5, #a7f3d0)' : 'linear-gradient(135deg, #fee2e2, #fecaca)'}; border-radius: 1rem; padding: 1.5rem; margin: 2rem 0; border: 2px solid ${wasImpostor ? '#6ee7b7' : '#fca5a5'};">
                        <p style="font-size: 1.25rem; font-weight: 600; text-align: center; color: #1f2937;">
                            ${wasImpostor 
                                ? '🎉 The group wins! You found the impostor!' 
                                : '😈 The impostor wins! They fooled everyone!'}
                        </p>
                    </div>
                    
                    <button class="btn-primary" onclick="initImpostorGame()">
                        Play Again
                    </button>
                </div>
            </div>
        `;
    }
}

function renderPlayerInputs() {
    const container = document.getElementById('player-inputs');
    container.innerHTML = impostorState.players.map((player, idx) => `
        <input 
            type="text" 
            class="input-field" 
            value="${player}" 
            placeholder="Player ${idx + 1}"
            onchange="updatePlayer(${idx}, this.value)"
        />
    `).join('');
}

function renderCategories() {
    const container = document.getElementById('category-grid');
    container.innerHTML = Object.keys(categories).map(cat => `
        <button 
            class="category-btn ${impostorState.category === cat ? 'active' : 'inactive'}"
            onclick="selectCategory('${cat}')"
        >
            ${cat}
        </button>
    `).join('');
}

function updatePlayer(index, value) {
    impostorState.players[index] = value;
    updateStartButton();
}

function addPlayer() {
    if (impostorState.players.length < 12) {
        impostorState.players.push('');
        renderPlayerInputs();
        updateStartButton();
    }
}

function selectCategory(category) {
    impostorState.category = category;
    renderCategories();
    updateStartButton();
}

function updateStartButton() {
    const validPlayers = impostorState.players.filter(p => p.trim());
    const btn = document.getElementById('start-btn');
    if (btn) {
        btn.disabled = validPlayers.length < 3 || !impostorState.category;
    }
}

function startImpostorGame() {
    const validPlayers = impostorState.players.filter(p => p.trim());
    if (validPlayers.length < 3 || !impostorState.category) return;
    
    const words = categories[impostorState.category];
    const word = words[Math.floor(Math.random() * words.length)];
    const impostor = Math.floor(Math.random() * validPlayers.length);
    
    impostorState.players = validPlayers;
    impostorState.secretWord = word;
    impostorState.impostorIndex = impostor;
    impostorState.currentPlayerIndex = 0;
    impostorState.gamePhase = 'reveal';
    
    renderImpostorGame();
}

function nextReveal() {
    if (impostorState.currentPlayerIndex < impostorState.players.length - 1) {
        impostorState.currentPlayerIndex++;
        renderImpostorGame();
    } else {
        impostorState.currentPlayerIndex = 0;
        impostorState.gamePhase = 'voting';
        renderImpostorGame();
    }
}

function submitVote(votedPlayerIndex) {
    impostorState.votes[impostorState.currentPlayerIndex] = votedPlayerIndex;
    
    if (Object.keys(impostorState.votes).length === impostorState.players.length) {
        impostorState.gamePhase = 'results';
        renderImpostorGame();
    } else {
        impostorState.currentPlayerIndex++;
        renderImpostorGame();
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadGames();
});