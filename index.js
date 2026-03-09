const addBtn = document.getElementById('addBtn');
const wordInput = document.getElementById('wordInput');
const meaningInput = document.getElementById('meaningInput');
const notesGrid = document.getElementById('notesGrid');

// Load data on start
let vocabList = JSON.parse(localStorage.getItem('myVocab')) || [];
renderAllCards();

function renderAllCards() {
    notesGrid.innerHTML = '';
    vocabList.forEach((item, index) => {
        createCardElement(item.word, item.meaning, index);
    });
}

function createCardElement(word, meaning, index) {
    const card = document.createElement('div');
    card.classList.add('note-card');
    card.innerHTML = `
        <span class="material-icons delete-icon">delete</span>
        <h3>${word}</h3>
        <p>${meaning}</p>
    `;

    card.querySelector('.delete-icon').addEventListener('click', () => {
        vocabList.splice(index, 1);
        saveAndRefresh();
    });

    notesGrid.appendChild(card);
}

function saveAndRefresh() {
    localStorage.setItem('myVocab', JSON.stringify(vocabList));
    renderAllCards();
}

addBtn.addEventListener('click', () => {
    const word = wordInput.value.trim();
    const meaning = meaningInput.value.trim();

    if (word && meaning) {
        vocabList.push({ word, meaning });
        saveAndRefresh();
        
        // Clear inputs
        wordInput.value = '';
        meaningInput.value = '';
        
        // Trigger the floating label to go back down by blurring
        wordInput.blur();
        meaningInput.blur();
    }
});

// Shortcut: Press Enter to add
meaningInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addBtn.click();
});