// All the images (Radu) image paths fixed (Salvatore)
const cardData = [
    { name: "Person 1", image: "Cards/1.webp" },
    { name: "Person 2", image: "Cards/2.webp" },
    { name: "Person 3", image: "Cards/3.webp" },
    { name: "Person 4", image: "Cards/4.webp" },
    { name: "Person 5", image: "Cards/5.webp" },
    { name: "Person 6", image: "Cards/6.webp" },
    { name: "Person 7", image: "Cards/7.webp" },
    { name: "Person 8", image: "Cards/8.webp" },
    { name: "Person 9", image: "Cards/9.webp" },
    { name: "Person 10", image: "Cards/10.webp" },
    { name: "Person 11", image: "Cards/11.webp" },
    { name: "Person 12", image: "Cards/12.webp" },
    { name: "Person 13", image: "Cards/13.webp" },
    { name: "Person 14", image: "Cards/14.webp" },
    { name: "Person 15", image: "Cards/15.webp" },
    { name: "Person 16", image: "Cards/16.webp" },
    { name: "Person 17", image: "Cards/17.webp" },
    { name: "Person 18", image: "Cards/18.webp" },
    { name: "Person 19", image: "Cards/19.webp" },
    { name: "Person 20", image: "Cards/20.webp" }
];
// The code that makes the pairs (Radu)
let cards = [];
cardData.forEach(function(card, index){
    cards.push({
        name: card.name,
        image: card.image,
        pairId: index
    });
    cards.push({
        name: card.name,
        image: card.image,
        pairId: index
    });
})
// This function shuffles the cards in a random order (Radu)
function shuffleCards(cardArray) {
    for (let i = cardArray.length - 1; i > 0; i--) {
        let randomIndex = Math.floor(Math.random() * (i + 1));
        let temp = cardArray[i];
        cardArray[i] = cardArray[randomIndex];
        cardArray[randomIndex] = temp;
    }
}

// Load saved game from localStorage (Krzysztof)
const STATE_KEY = "memoryGameState_v2";
const BEST_KEY = "memoryGameBest_v2";
let savedState = null;
try {
    savedState = JSON.parse(localStorage.getItem(STATE_KEY));
} catch (e) {
    savedState = null;
}
// Saved game is valid only if it has the right number of cards (Krzysztof)
if (!savedState || !Array.isArray(savedState.order) || savedState.order.length != cards.length) {
    savedState = null;
}

// Moves variables, best = fewest moves, 0 means no best yet (Krzysztof)
let moves = savedState ? savedState.moves : 0;
let bestMoves = Number(localStorage.getItem(BEST_KEY)) || 0;

if (savedState) {
    // Rebuild the saved card order (Krzysztof)
    cards = savedState.order.map(function(id) {
        return { name: cardData[id].name, image: cardData[id].image, pairId: id };
    });
} else {
    shuffleCards(cards);
}

// Moves, best and new game button from the HTML (Krzysztof)
const board = document.getElementById("board");
const movesElement = document.getElementById("moves");
const bestElement = document.getElementById("best");

// Update the moves text (Krzysztof)
function updateScoreBar() {
    movesElement.textContent = moves;
    bestElement.textContent = bestMoves || "-";
}

// Save moves and game state (Krzysztof)
function saveState() {
    const matched = Array.from(board.children).map(function(el) {
        return el.classList.contains("matched");
    });
    localStorage.setItem(STATE_KEY, JSON.stringify({
        order: cards.map(function(c) { return c.pairId; }),
        matched: matched,
        moves: moves
    }));
}

// This will render the shuffled cards (Radu) click function (Salvatore)
cards.forEach(function(card, index){
    const cardElement = document.createElement("div");
    cardElement.className = "card";
    cardElement.dataset.pair = card.pairId;
    // Restore matched cards (Krzysztof)
    if (savedState && savedState.matched[index]) {
        cardElement.classList.add("flipped", "matched");
    }
    cardElement.addEventListener("click", function() {
        cardClicked(cardElement);
    });
    // Inner element owns the 3D rotation; the outer card stays in the grid.
    const innerElement = document.createElement("div");
    innerElement.className = "card-inner";

    const backElement = document.createElement("div");
    backElement.className = "card-back";
    backElement.setAttribute("aria-label", "Roesgaard");

    const imageElement = document.createElement("img");
    imageElement.className = "card-front";
    imageElement.src = card.image;
    imageElement.alt = card.name;
    imageElement.loading = "eager";
    imageElement.decoding = "async";

    innerElement.appendChild(backElement);
    innerElement.appendChild(imageElement);
    cardElement.appendChild(innerElement);
    board.appendChild(cardElement);
});
// Verify that every original portrait file is reachable from the game folder.
cardData.forEach(function(card) {
    const testImage = new Image();
    testImage.onload = function() {
        console.log("Loaded portrait:", card.image);
    };
    testImage.onerror = function() {
        console.error("Could not load portrait:", card.image,
            "Check that the Cards folder is beside index.html.");
    };
    testImage.src = card.image;
});

console.log(cards.length);
updateScoreBar(); 
// This lets the player click the cards (Salvatore)
let firstCard = null; 
let secondCard = null;   
function cardClicked(card) {
    if (secondCard != null) {
        return;
    }
    if (card == firstCard) {
        return;
    }
    if (card.classList.contains("matched")) {
        return;
    }
    card.classList.add("flipped");
    if (firstCard == null) {
        firstCard = card;
    } else {
        secondCard = card;
        moves++; 
        if (checkPair(firstCard, secondCard)) {
            firstCard.classList.add("matched");
            secondCard.classList.add("matched");
            firstCard = null;
            secondCard = null;
            checkWin(); 
        } else {
            setTimeout(function() {
                firstCard.classList.remove("flipped");
                secondCard.classList.remove("flipped");
                firstCard = null;
                secondCard = null;
            }, 1000);
        }
        updateScoreBar(); 
        saveState(); 
    }
}
// This checks if two cards are a correct pair (Salvatore)
function checkPair(firstCard, secondCard) {
    if (firstCard == secondCard) {
        return false;
    }
    if (firstCard.dataset.pair == secondCard.dataset.pair) {
        return true;
    } else {
        return false;
    }
}


/*Tim. Declare 2 variables*/
const welcomeScreen = document.getElementById("welcome-screen");
const gameScreen = document.getElementById("game-screen");

/*Add event listener, hide Welcome Screen in and show Game Screen in function */
document.getElementById("start-button").addEventListener("click", function() {
    welcomeScreen.style.transition = "opacity 0.5s ";
    welcomeScreen.style.opacity = "0";
    gameScreen.removeAttribute("hidden");
    gameScreen.style.opacity = "1";
    setTimeout(function() {
        welcomeScreen.style.display = "none";
        localStorage.removeItem(STATE_KEY);
    }, 500);
});

// When all cards are matched, save best (fewest) moves (Krzysztof)
function checkWin() {
    if (document.querySelectorAll(".card.matched").length == cards.length) {
        if (bestMoves == 0 || moves < bestMoves) {
            bestMoves = moves;
            localStorage.setItem(BEST_KEY, bestMoves);
        }
    }
}
