document.addEventListener('DOMContentLoaded', function() {
    const gameBoard = document.getElementById('game-board');
    const startGameBtn = document.getElementById('start-game-btn');
    const cashOutBtn = document.getElementById('cash-out-btn');
    const bombCountDisplay = document.getElementById('bomb-count');
    const gemCountDisplay = document.getElementById('gem-count');
    
    // Game state
    let gameActive = false;
    let bombs = 5;
    let gems = 20;
    let multiplier = 1.0;
    let revealedCells = 0;
    let betAmount = 10.00;
    
    // Initialize game board
    function initializeBoard() {
        gameBoard.innerHTML = '';
        gameBoard.style.gridTemplateColumns = `repeat(5, 1fr)`;
        
        for (let i = 0; i < 25; i++) {
            const cell = document.createElement('div');
            cell.className = 'aspect-square bg-gray-700 rounded flex items-center justify-center cursor-pointer transition-all hover:bg-gray-600';
            cell.dataset.index = i;
            cell.dataset.type = 'hidden';
            cell.innerHTML = '<i data-feather="help-circle" class="text-gray-400"></i>';
            cell.addEventListener('click', handleCellClick);
            gameBoard.appendChild(cell);
        }
        
        feather.replace();
    }
    
    // Start new game
    function startGame() {
        gameActive = true;
        revealedCells = 0;
        multiplier = 1.0;
        startGameBtn.classList.add('hidden');
        cashOutBtn.classList.remove('hidden');
        initializeBoard();
        
        // TODO: Setup bombs and gems randomly
    }
    
    // Handle cell click
    function handleCellClick(e) {
        if (!gameActive) return;
        
        const cell = e.currentTarget;
        if (cell.dataset.type !== 'hidden') return;
        
        // TODO: Determine if cell is bomb or gem
        // For now, randomly decide
        const isBomb = Math.random() < (bombs / (25 - revealedCells));
        
        if (isBomb) {
            // Bomb - game over
            cell.dataset.type = 'bomb';
            cell.innerHTML = '<i data-feather="x" class="text-red-500"></i>';
            cell.classList.remove('hover:bg-gray-600');
            cell.classList.add('bg-red-900/50');
            gameOver(false);
        } else {
            // Gem - continue
            cell.dataset.type = 'gem';
            cell.innerHTML = '<i data-feather="diamond" class="text-green-500"></i>';
            cell.classList.remove('hover:bg-gray-600');
            cell.classList.add('bg-green-900/50');
            
            revealedCells++;
            multiplier += 0.5;
            updateMultiplier();
            
            // Check if all gems found
            if (revealedCells === gems) {
                gameOver(true);
            }
        }
        
        feather.replace();
    }
    
    // Update multiplier display
    function updateMultiplier() {
        document.querySelector('#game-board + div .text-2xl').textContent = multiplier.toFixed(2) + 'x';
    }
    
    // Game over
    function gameOver(win) {
        gameActive = false;
        cashOutBtn.classList.add('hidden');
        startGameBtn.classList.remove('hidden');
        
        // Reveal all cells
        const cells = gameBoard.querySelectorAll('[data-type="hidden"]');
        cells.forEach(cell => {
            cell.dataset.type = 'unrevealed';
            cell.innerHTML = '<i data-feather="minus" class="text-gray-500"></i>';
            cell.classList.remove('hover:bg-gray-600', 'cursor-pointer');
        });
        
        if (win) {
            // TODO: Handle win
            setTimeout(() => {
                alert(`You won $${(betAmount * multiplier).toFixed(2)}!`);
            }, 300);
        } else {
            // TODO: Handle loss
            setTimeout(() => {
                alert('Game Over! You hit a bomb.');
            }, 300);
        }
        
        feather.replace();
    }
    
    // Cash out
    function cashOut() {
        if (!gameActive) return;
        gameOver(true);
    }
    
    // Event listeners
    startGameBtn.addEventListener('click', startGame);
    cashOutBtn.addEventListener('click', cashOut);
    
    // Initialize
    bombCountDisplay.textContent = bombs;
    gemCountDisplay.textContent = gems;
    initializeBoard();
});