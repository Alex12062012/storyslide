// Game State
const gameState = {
    narrator: '',
    players: [],
    slides: {},
    currentSlide: null,
    selectedElements: [],
    templates: [],
    backgrounds: []
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeSetup();
    initializeGame();
    loadTemplatesAndBackgrounds();
});

// ========== SETUP SCREEN ==========
function initializeSetup() {
    const addPlayerBtn = document.getElementById('add-player-btn');
    const startGameBtn = document.getElementById('start-game-btn');
    
    addPlayerBtn.addEventListener('click', addPlayerInput);
    startGameBtn.addEventListener('click', startGame);
}

function addPlayerInput() {
    const playersList = document.getElementById('players-list');
    const playerIndex = gameState.players.length;
    
    const playerItem = document.createElement('div');
    playerItem.className = 'player-item';
    playerItem.innerHTML = `
        <div class="player-avatar-preview" id="preview-${playerIndex}">👤</div>
        <div class="player-inputs">
            <input type="text" placeholder="Nom du personnage" class="input-field player-name" data-index="${playerIndex}">
            <input type="file" accept="image/*" class="player-avatar" data-index="${playerIndex}">
        </div>
        <button class="remove-player-btn" onclick="removePlayer(${playerIndex})">✕</button>
    `;
    
    playersList.appendChild(playerItem);
    
    // Handle avatar upload
    const avatarInput = playerItem.querySelector('.player-avatar');
    avatarInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const preview = document.getElementById(`preview-${playerIndex}`);
                preview.innerHTML = `<img src="${event.target.result}" alt="Avatar">`;
                
                if (!gameState.players[playerIndex]) {
                    gameState.players[playerIndex] = {};
                }
                gameState.players[playerIndex].avatar = event.target.result;
            };
            reader.readAsDataURL(file);
        }
    });
}

function removePlayer(index) {
    const playersList = document.getElementById('players-list');
    playersList.children[index].remove();
    gameState.players.splice(index, 1);
}

function startGame() {
    const narratorName = document.getElementById('narrator-name').value;
    if (!narratorName) {
        alert('Veuillez entrer le nom du narrateur');
        return;
    }
    
    gameState.narrator = narratorName;
    
    // Collect player info
    const playerNames = document.querySelectorAll('.player-name');
    gameState.players = [];
    
    playerNames.forEach((input, index) => {
        if (input.value) {
            gameState.players.push({
                name: input.value,
                avatar: gameState.players[index]?.avatar || null,
                notes: ''
            });
        }
    });
    
    if (gameState.players.length === 0) {
        alert('Veuillez ajouter au moins un joueur');
        return;
    }
    
    // Initialize first slide
    initializeSlides();
    
    // Switch to game screen
    document.getElementById('setup-screen').classList.remove('active');
    document.getElementById('game-screen').classList.add('active');
    
    // Render characters panel
    renderCharactersPanel();
}

// ========== GAME INITIALIZATION ==========
function initializeSlides() {
    gameState.currentSlide = '0-0';
    gameState.slides['0-0'] = {
        name: 'Salle de départ',
        background: null,
        elements: [],
        connections: {
            up: null,
            down: null,
            left: null,
            right: null
        }
    };
    
    // Add players to first slide
    gameState.players.forEach((player, index) => {
        const element = {
            id: `player-${index}`,
            type: 'character',
            player: index,
            x: 100 + (index * 120),
            y: 100,
            width: 80,
            height: 80,
            rotation: 0,
            zIndex: 100 + index
        };
        gameState.slides['0-0'].elements.push(element);
    });
    
    renderCurrentSlide();
}

function initializeGame() {
    // Navigation
    document.getElementById('nav-up').addEventListener('click', () => navigate('up'));
    document.getElementById('nav-down').addEventListener('click', () => navigate('down'));
    document.getElementById('nav-left').addEventListener('click', () => navigate('left'));
    document.getElementById('nav-right').addEventListener('click', () => navigate('right'));
    
    // Canvas interactions
    const canvas = document.getElementById('canvas-elements');
    canvas.addEventListener('click', handleCanvasClick);
    canvas.addEventListener('contextmenu', handleCanvasRightClick);
    
    // Buttons
    document.getElementById('add-slide-btn').addEventListener('click', showAddSlideModal);
    document.getElementById('change-background-btn').addEventListener('click', showBackgroundModal);
    document.getElementById('add-text-btn').addEventListener('click', addTextElement);
    document.getElementById('roll-dice-btn').addEventListener('click', rollDice);
    document.getElementById('characters-panel-btn').addEventListener('click', showCharactersPanel);
    document.getElementById('save-game-btn').addEventListener('click', saveGame);
    document.getElementById('load-game-btn').addEventListener('click', loadGame);
    
    // Modals
    setupModals();
    
    // Template categories
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            filterTemplates(e.target.dataset.category);
        });
    });
    
    // Template search
    document.getElementById('template-search').addEventListener('input', (e) => {
        searchTemplates(e.target.value);
    });
    
    // Sidebar toggles
    document.getElementById('toggle-templates').addEventListener('click', () => {
        document.getElementById('templates-sidebar').classList.toggle('collapsed');
    });
    
    document.getElementById('toggle-dice').addEventListener('click', () => {
        document.getElementById('dice-sidebar').classList.toggle('collapsed');
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', handleKeyboard);
}

// ========== TEMPLATES & BACKGROUNDS ==========
function loadTemplatesAndBackgrounds() {
    // Templates data with placeholder icons
    gameState.templates = [
        // Weapons
        { id: 'sword', name: 'Épée', category: 'weapons', icon: '⚔️' },
        { id: 'bow', name: 'Arc', category: 'weapons', icon: '🏹' },
        { id: 'staff', name: 'Bâton', category: 'weapons', icon: '🪄' },
        { id: 'axe', name: 'Hache', category: 'weapons', icon: '🪓' },
        { id: 'dagger', name: 'Dague', category: 'weapons', icon: '🗡️' },
        
        // Monsters
        { id: 'goblin', name: 'Gobelin', category: 'monsters', icon: '👺' },
        { id: 'dragon', name: 'Dragon', category: 'monsters', icon: '🐉' },
        { id: 'skeleton', name: 'Squelette', category: 'monsters', icon: '💀' },
        { id: 'ghost', name: 'Fantôme', category: 'monsters', icon: '👻' },
        { id: 'demon', name: 'Démon', category: 'monsters', icon: '😈' },
        { id: 'wolf', name: 'Loup', category: 'monsters', icon: '🐺' },
        
        // Vegetation
        { id: 'tree', name: 'Arbre', category: 'vegetation', icon: '🌳' },
        { id: 'bush', name: 'Buisson', category: 'vegetation', icon: '🌿' },
        { id: 'flower', name: 'Fleur', category: 'vegetation', icon: '🌸' },
        { id: 'mushroom', name: 'Champignon', category: 'vegetation', icon: '🍄' },
        { id: 'cactus', name: 'Cactus', category: 'vegetation', icon: '🌵' },
        
        // Objects
        { id: 'chest', name: 'Coffre', category: 'objects', icon: '📦' },
        { id: 'potion', name: 'Potion', category: 'objects', icon: '🧪' },
        { id: 'book', name: 'Livre', category: 'objects', icon: '📖' },
        { id: 'key', name: 'Clé', category: 'objects', icon: '🔑' },
        { id: 'coin', name: 'Pièce', category: 'objects', icon: '🪙' },
        { id: 'gem', name: 'Gemme', category: 'objects', icon: '💎' },
        
        // Effects
        { id: 'fire', name: 'Feu', category: 'effects', icon: '🔥' },
        { id: 'lightning', name: 'Foudre', category: 'effects', icon: '⚡' },
        { id: 'magic', name: 'Magie', category: 'effects', icon: '✨' },
        { id: 'poison', name: 'Poison', category: 'effects', icon: '☠️' },
        { id: 'heal', name: 'Soin', category: 'effects', icon: '💚' },
        
        // Misc
        { id: 'torch', name: 'Torche', category: 'misc', icon: '🔦' },
        { id: 'shield', name: 'Bouclier', category: 'misc', icon: '🛡️' },
        { id: 'door', name: 'Porte', category: 'misc', icon: '🚪' },
        { id: 'flag', name: 'Drapeau', category: 'misc', icon: '🚩' },
        { id: 'tent', name: 'Tente', category: 'misc', icon: '⛺' }
    ];
    
    // Backgrounds
    gameState.backgrounds = [
        { id: 'forest', name: 'Forêt', color: '#3d5e3f' },
        { id: 'dungeon', name: 'Donjon', color: '#4a4a4a' },
        { id: 'cave', name: 'Grotte', color: '#5c4033' },
        { id: 'castle', name: 'Château', color: '#7a7060' },
        { id: 'village', name: 'Village', color: '#8b7355' },
        { id: 'mountain', name: 'Montagne', color: '#a0a0a0' },
        { id: 'boss', name: 'Salle du Boss', color: '#8b2e2e' },
        { id: 'treasure', name: 'Salle au Trésor', color: '#d4af37' }
    ];
    
    renderTemplates();
    renderBackgrounds();
}

function renderTemplates() {
    const grid = document.getElementById('templates-grid');
    grid.innerHTML = '';
    
    gameState.templates.forEach(template => {
        const item = document.createElement('div');
        item.className = 'template-item';
        item.draggable = true;
        item.dataset.templateId = template.id;
        item.innerHTML = `
            <div style="font-size: 3rem;">${template.icon}</div>
            <div class="template-name">${template.name}</div>
        `;
        
        item.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('template', template.id);
        });
        
        grid.appendChild(item);
    });
}

function filterTemplates(category) {
    const items = document.querySelectorAll('.template-item');
    items.forEach(item => {
        const templateId = item.dataset.templateId;
        const template = gameState.templates.find(t => t.id === templateId);
        
        if (category === 'all' || template.category === category) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
}

function searchTemplates(query) {
    const items = document.querySelectorAll('.template-item');
    const lowerQuery = query.toLowerCase();
    
    items.forEach(item => {
        const templateId = item.dataset.templateId;
        const template = gameState.templates.find(t => t.id === templateId);
        
        if (template.name.toLowerCase().includes(lowerQuery)) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
}

function renderBackgrounds() {
    const grid = document.getElementById('backgrounds-grid');
    grid.innerHTML = '';
    
    gameState.backgrounds.forEach(bg => {
        const option = document.createElement('div');
        option.className = 'background-option';
        option.style.background = `linear-gradient(135deg, ${bg.color}, ${adjustColor(bg.color, -20)})`;
        option.innerHTML = `<div class="background-name">${bg.name}</div>`;
        
        option.addEventListener('click', () => {
            setBackground(bg.id);
            closeModal('background-modal');
        });
        
        grid.appendChild(option);
    });
}

function adjustColor(color, amount) {
    const num = parseInt(color.replace('#', ''), 16);
    const r = Math.max(0, Math.min(255, (num >> 16) + amount));
    const g = Math.max(0, Math.min(255, ((num >> 8) & 0x00FF) + amount));
    const b = Math.max(0, Math.min(255, (num & 0x0000FF) + amount));
    return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
}

// ========== SLIDE MANAGEMENT ==========
function renderCurrentSlide() {
    const slide = gameState.slides[gameState.currentSlide];
    if (!slide) return;
    
    // Update slide name
    document.getElementById('slide-name').textContent = slide.name;
    
    // Update background
    const canvasBackground = document.getElementById('canvas-background');
    if (slide.background) {
        const bg = gameState.backgrounds.find(b => b.id === slide.background);
        canvasBackground.style.background = `linear-gradient(135deg, ${bg.color}, ${adjustColor(bg.color, -20)})`;
    } else {
        canvasBackground.style.background = '#e8dcc8';
    }
    
    // Update navigation buttons
    updateNavigationButtons();
    
    // Render elements
    renderElements();
}

function renderElements() {
    const container = document.getElementById('canvas-elements');
    container.innerHTML = '';
    
    const slide = gameState.slides[gameState.currentSlide];
    if (!slide) return;
    
    slide.elements.sort((a, b) => a.zIndex - b.zIndex).forEach(element => {
        const el = document.createElement('div');
        el.className = 'canvas-element';
        el.dataset.elementId = element.id;
        el.style.left = element.x + 'px';
        el.style.top = element.y + 'px';
        el.style.width = element.width + 'px';
        el.style.height = element.height + 'px';
        el.style.transform = `rotate(${element.rotation}deg)`;
        el.style.zIndex = element.zIndex;
        
        if (element.type === 'character') {
            el.classList.add('character');
            const player = gameState.players[element.player];
            if (player.avatar) {
                el.innerHTML = `<img src="${player.avatar}" alt="${player.name}">`;
            } else {
                el.innerHTML = `<div style="font-size: 2rem;">👤</div>`;
            }
        } else if (element.type === 'template') {
            const template = gameState.templates.find(t => t.id === element.templateId);
            el.innerHTML = `<div style="font-size: 3rem;">${template.icon}</div>`;
        } else if (element.type === 'text') {
            el.classList.add('canvas-text');
            el.innerHTML = `<textarea>${element.text || ''}</textarea>`;
            el.querySelector('textarea').addEventListener('input', (e) => {
                element.text = e.target.value;
            });
        }
        
        makeDraggable(el, element);
        container.appendChild(el);
    });
}

function makeDraggable(el, element) {
    let isDragging = false;
    let startX, startY, initialX, initialY;
    
    el.addEventListener('mousedown', (e) => {
        if (e.target.tagName === 'TEXTAREA') return;
        
        isDragging = true;
        startX = e.clientX;
        startY = e.clientY;
        initialX = element.x;
        initialY = element.y;
        
        if (!e.shiftKey) {
            clearSelection();
        }
        selectElement(element.id);
        
        e.preventDefault();
    });
    
    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        
        const deltaX = e.clientX - startX;
        const deltaY = e.clientY - startY;
        
        gameState.selectedElements.forEach(id => {
            const elem = findElement(id);
            if (elem) {
                if (id === element.id) {
                    elem.x = initialX + deltaX;
                    elem.y = initialY + deltaY;
                } else {
                    elem.x += deltaX;
                    elem.y += deltaY;
                }
            }
        });
        
        startX = e.clientX;
        startY = e.clientY;
        initialX = element.x;
        initialY = element.y;
        
        renderElements();
    });
    
    document.addEventListener('mouseup', () => {
        isDragging = false;
    });
}

function findElement(id) {
    for (const slideKey in gameState.slides) {
        const elem = gameState.slides[slideKey].elements.find(e => e.id === id);
        if (elem) return elem;
    }
    return null;
}

function selectElement(id) {
    if (!gameState.selectedElements.includes(id)) {
        gameState.selectedElements.push(id);
    }
    updateSelection();
}

function clearSelection() {
    gameState.selectedElements = [];
    updateSelection();
}

function updateSelection() {
    document.querySelectorAll('.canvas-element').forEach(el => {
        if (gameState.selectedElements.includes(el.dataset.elementId)) {
            el.classList.add('selected');
        } else {
            el.classList.remove('selected');
        }
    });
}

function handleCanvasClick(e) {
    if (e.target.id === 'canvas-elements' || e.target.id === 'canvas') {
        clearSelection();
    }
}

function handleCanvasRightClick(e) {
    e.preventDefault();
    
    if (gameState.selectedElements.length > 0) {
        showContextMenu(e.clientX, e.clientY);
    }
}

// ========== NAVIGATION ==========
function navigate(direction) {
    const slide = gameState.slides[gameState.currentSlide];
    const targetSlide = slide.connections[direction];
    
    if (targetSlide && gameState.slides[targetSlide]) {
        // Move selected elements to target slide
        if (gameState.selectedElements.length > 0) {
            const currentSlideData = gameState.slides[gameState.currentSlide];
            const targetSlideData = gameState.slides[targetSlide];
            
            gameState.selectedElements.forEach(id => {
                const elementIndex = currentSlideData.elements.findIndex(e => e.id === id);
                if (elementIndex !== -1) {
                    const element = currentSlideData.elements.splice(elementIndex, 1)[0];
                    targetSlideData.elements.push(element);
                }
            });
            
            clearSelection();
        }
        
        gameState.currentSlide = targetSlide;
        renderCurrentSlide();
    }
}

function updateNavigationButtons() {
    const slide = gameState.slides[gameState.currentSlide];
    
    ['up', 'down', 'left', 'right'].forEach(dir => {
        const btn = document.getElementById(`nav-${dir}`);
        btn.disabled = !slide.connections[dir] || !gameState.slides[slide.connections[dir]];
    });
}

// ========== ADD SLIDE ==========
function showAddSlideModal() {
    openModal('add-slide-modal');
    
    document.querySelectorAll('.btn-direction').forEach(btn => {
        btn.onclick = () => {
            addSlide(btn.dataset.direction);
            closeModal('add-slide-modal');
        };
    });
}

function addSlide(direction) {
    const [row, col] = gameState.currentSlide.split('-').map(Number);
    let newRow = row, newCol = col;
    
    switch (direction) {
        case 'up': newRow--; break;
        case 'down': newRow++; break;
        case 'left': newCol--; break;
        case 'right': newCol++; break;
    }
    
    const newSlideKey = `${newRow}-${newCol}`;
    
    if (!gameState.slides[newSlideKey]) {
        gameState.slides[newSlideKey] = {
            name: `Salle ${Object.keys(gameState.slides).length + 1}`,
            background: null,
            elements: [],
            connections: {
                up: null,
                down: null,
                left: null,
                right: null
            }
        };
        
        // Create bidirectional connection
        gameState.slides[gameState.currentSlide].connections[direction] = newSlideKey;
        
        const oppositeDir = {
            'up': 'down',
            'down': 'up',
            'left': 'right',
            'right': 'left'
        };
        gameState.slides[newSlideKey].connections[oppositeDir[direction]] = gameState.currentSlide;
    }
    
    updateNavigationButtons();
}

// ========== BACKGROUND ==========
function showBackgroundModal() {
    openModal('background-modal');
}

function setBackground(bgId) {
    gameState.slides[gameState.currentSlide].background = bgId;
    renderCurrentSlide();
}

// ========== TEXT ELEMENT ==========
function addTextElement() {
    const slide = gameState.slides[gameState.currentSlide];
    const textElement = {
        id: `text-${Date.now()}`,
        type: 'text',
        text: 'Nouveau texte',
        x: 200,
        y: 200,
        width: 200,
        height: 100,
        rotation: 0,
        zIndex: 1000
    };
    
    slide.elements.push(textElement);
    renderElements();
}

// ========== TEMPLATE DROP ==========
document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('canvas');
    
    canvas.addEventListener('dragover', (e) => {
        e.preventDefault();
    });
    
    canvas.addEventListener('drop', (e) => {
        e.preventDefault();
        const templateId = e.dataTransfer.getData('template');
        if (templateId) {
            addTemplateToCanvas(templateId, e.offsetX, e.offsetY);
        }
    });
});

function addTemplateToCanvas(templateId, x, y) {
    const slide = gameState.slides[gameState.currentSlide];
    const templateElement = {
        id: `template-${Date.now()}`,
        type: 'template',
        templateId: templateId,
        x: x,
        y: y,
        width: 80,
        height: 80,
        rotation: 0,
        zIndex: 500
    };
    
    slide.elements.push(templateElement);
    renderElements();
}

// ========== DICE ROLLER ==========
function rollDice() {
    const min = parseInt(document.getElementById('dice-min').value);
    const max = parseInt(document.getElementById('dice-max').value);
    
    if (min >= max) {
        alert('Le minimum doit être inférieur au maximum');
        return;
    }
    
    const wheel = document.querySelector('.dice-wheel');
    const resultEl = document.getElementById('dice-result');
    
    wheel.classList.add('spinning');
    resultEl.textContent = '?';
    
    setTimeout(() => {
        const result = Math.floor(Math.random() * (max - min + 1)) + min;
        resultEl.textContent = result;
        wheel.classList.remove('spinning');
    }, 1000);
}

// ========== CHARACTERS PANEL ==========
function showCharactersPanel() {
    openModal('characters-panel');
}

function renderCharactersPanel() {
    const grid = document.getElementById('characters-grid');
    grid.innerHTML = '';
    
    gameState.players.forEach((player, index) => {
        const card = document.createElement('div');
        card.className = 'character-card';
        
        const avatarHtml = player.avatar 
            ? `<img src="${player.avatar}" alt="${player.name}">`
            : '<div style="width:100px;height:100px;border-radius:50%;border:3px solid var(--accent-gold);display:flex;align-items:center;justify-content:center;font-size:3rem;background:var(--parchment-dark)">👤</div>';
        
        card.innerHTML = `
            ${avatarHtml}
            <h3>${player.name}</h3>
            <textarea placeholder="Notes du personnage...">${player.notes || ''}</textarea>
        `;
        
        card.querySelector('textarea').addEventListener('input', (e) => {
            gameState.players[index].notes = e.target.value;
        });
        
        grid.appendChild(card);
    });
}

// ========== CONTEXT MENU ==========
function showContextMenu(x, y) {
    const menu = document.getElementById('context-menu');
    menu.style.left = x + 'px';
    menu.style.top = y + 'px';
    menu.classList.add('active');
    
    document.addEventListener('click', closeContextMenu);
}

function closeContextMenu() {
    document.getElementById('context-menu').classList.remove('active');
    document.removeEventListener('click', closeContextMenu);
}

document.querySelectorAll('.context-menu-item').forEach(item => {
    item.addEventListener('click', (e) => {
        const action = e.target.dataset.action;
        handleContextAction(action);
        closeContextMenu();
    });
});

function handleContextAction(action) {
    const slide = gameState.slides[gameState.currentSlide];
    
    switch (action) {
        case 'duplicate':
            gameState.selectedElements.forEach(id => {
                const element = slide.elements.find(e => e.id === id);
                if (element) {
                    const duplicate = { ...element, id: `${element.type}-${Date.now()}`, x: element.x + 20, y: element.y + 20 };
                    slide.elements.push(duplicate);
                }
            });
            break;
        case 'bring-front':
            gameState.selectedElements.forEach(id => {
                const element = slide.elements.find(e => e.id === id);
                if (element) element.zIndex = Math.max(...slide.elements.map(e => e.zIndex)) + 1;
            });
            break;
        case 'send-back':
            gameState.selectedElements.forEach(id => {
                const element = slide.elements.find(e => e.id === id);
                if (element) element.zIndex = Math.min(...slide.elements.map(e => e.zIndex)) - 1;
            });
            break;
        case 'delete':
            gameState.selectedElements.forEach(id => {
                const index = slide.elements.findIndex(e => e.id === id);
                if (index !== -1) slide.elements.splice(index, 1);
            });
            clearSelection();
            break;
    }
    
    renderElements();
}

// ========== KEYBOARD SHORTCUTS ==========
function handleKeyboard(e) {
    if (e.key === 'Delete' && gameState.selectedElements.length > 0) {
        handleContextAction('delete');
    }
    
    if (e.key === 'Escape') {
        clearSelection();
    }
    
    if ((e.ctrlKey || e.metaKey) && e.key === 'a') {
        e.preventDefault();
        const slide = gameState.slides[gameState.currentSlide];
        gameState.selectedElements = slide.elements.map(el => el.id);
        updateSelection();
    }
}

// ========== MODALS ==========
function setupModals() {
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.target.closest('.modal').classList.remove('active');
        });
    });
    
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });
}

function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// ========== SAVE / LOAD ==========
function saveGame() {
    const saveData = JSON.stringify(gameState);
    const blob = new Blob([saveData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `narrateur-save-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
}

function loadGame() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    
    input.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const loadedState = JSON.parse(event.target.result);
                    Object.assign(gameState, loadedState);
                    renderCurrentSlide();
                    renderCharactersPanel();
                    alert('Partie chargée avec succès!');
                } catch (error) {
                    alert('Erreur lors du chargement de la partie');
                }
            };
            reader.readAsText(file);
        }
    });
    
    input.click();
}
