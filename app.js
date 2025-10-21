// Application state
let workoutData = loadWorkoutData();
let currentExercise = null;
let selectedDate = new Date();

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    initializeTabs();
    renderExercises();
    setupSearch();
    setupModal();
    updateHistoryView();
    updateStatsView();
});

// Data management
function loadWorkoutData() {
    const data = localStorage.getItem('workoutData');
    return data ? JSON.parse(data) : { workouts: [], exerciseCount: {} };
}

function saveWorkoutData() {
    localStorage.setItem('workoutData', JSON.stringify(workoutData));
}

function getExerciseUseCount(exerciseName) {
    return workoutData.exerciseCount[exerciseName] || 0;
}

function incrementExerciseCount(exerciseName) {
    if (!workoutData.exerciseCount[exerciseName]) {
        workoutData.exerciseCount[exerciseName] = 0;
    }
    workoutData.exerciseCount[exerciseName]++;
}

// Tab management
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabName = button.dataset.tab;
            switchTab(tabName);
        });
    });
}

function switchTab(tabName) {
    // Update buttons
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

    // Update content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(`${tabName}-tab`).classList.add('active');

    // Refresh data if needed
    if (tabName === 'history') {
        updateHistoryView();
    } else if (tabName === 'stats') {
        updateStatsView();
    }
}

// Exercise rendering
function renderExercises(filter = 'all', searchTerm = '') {
    const container = document.getElementById('exercises-list');

    // Sort exercises by usage count (most used first)
    const sortedExercises = [...EXERCISES].sort((a, b) => {
        return getExerciseUseCount(b.name) - getExerciseUseCount(a.name);
    });

    // Filter exercises
    let filteredExercises = sortedExercises.filter(exercise => {
        const matchesCategory = filter === 'all' || exercise.category === filter;
        const matchesSearch = exercise.name.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    container.innerHTML = '';

    filteredExercises.forEach(exercise => {
        const card = createExerciseCard(exercise);
        container.appendChild(card);
    });

    if (filteredExercises.length === 0) {
        container.innerHTML = '<div class="no-workouts">No exercises found. Try adjusting your filters!</div>';
    }
}

function createExerciseCard(exercise) {
    const card = document.createElement('div');
    card.className = 'exercise-card';

    const useCount = getExerciseUseCount(exercise.name);

    card.innerHTML = `
        <div class="category">${exercise.emoji} ${exercise.category}</div>
        ${useCount > 0 ? `<div class="use-count">${useCount}x</div>` : ''}
        <h3>${exercise.name}</h3>
    `;

    card.addEventListener('click', () => {
        openExerciseModal(exercise);
    });

    return card;
}

// Search and filter
function setupSearch() {
    const searchInput = document.getElementById('search');
    const filterSelect = document.getElementById('filter-category');

    searchInput.addEventListener('input', () => {
        renderExercises(filterSelect.value, searchInput.value);
    });

    filterSelect.addEventListener('change', () => {
        renderExercises(filterSelect.value, searchInput.value);
    });
}

// Modal management
function setupModal() {
    const modal = document.getElementById('exercise-modal');
    const closeBtn = document.querySelector('.close');
    const cancelBtn = document.getElementById('cancel-btn');
    const saveBtn = document.getElementById('save-exercise-btn');
    const addSetBtn = document.getElementById('add-set-btn');

    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    saveBtn.addEventListener('click', saveExercise);
    addSetBtn.addEventListener('click', addSetRow);

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
}

function openExerciseModal(exercise) {
    currentExercise = exercise;
    const modal = document.getElementById('exercise-modal');
    const modalTitle = document.getElementById('modal-exercise-name');

    modalTitle.textContent = `${exercise.emoji} ${exercise.name}`;

    // Reset sets container to one set
    const setsContainer = document.getElementById('sets-container');
    setsContainer.innerHTML = `
        <div class="set-row">
            <label>Set 1:</label>
            <input type="number" class="reps-input" placeholder="Reps" min="1">
            <input type="number" class="weight-input" placeholder="Weight (lbs)" min="0" step="5">
        </div>
    `;

    modal.style.display = 'block';
}

function closeModal() {
    const modal = document.getElementById('exercise-modal');
    modal.style.display = 'none';
    currentExercise = null;
}

function addSetRow() {
    const setsContainer = document.getElementById('sets-container');
    const setCount = setsContainer.children.length + 1;

    const setRow = document.createElement('div');
    setRow.className = 'set-row';
    setRow.innerHTML = `
        <label>Set ${setCount}:</label>
        <input type="number" class="reps-input" placeholder="Reps" min="1">
        <input type="number" class="weight-input" placeholder="Weight (lbs)" min="0" step="5">
    `;

    setsContainer.appendChild(setRow);
}

function saveExercise() {
    const setsContainer = document.getElementById('sets-container');
    const setRows = setsContainer.querySelectorAll('.set-row');

    const sets = [];
    let isValid = true;

    setRows.forEach(row => {
        const reps = parseInt(row.querySelector('.reps-input').value);
        const weight = parseFloat(row.querySelector('.weight-input').value) || 0;

        if (reps > 0) {
            sets.push({ reps, weight });
        } else {
            isValid = false;
        }
    });

    if (!isValid || sets.length === 0) {
        alert('Please enter valid reps for all sets!');
        return;
    }

    // Save workout
    const workout = {
        exercise: currentExercise.name,
        category: currentExercise.category,
        emoji: currentExercise.emoji,
        sets: sets,
        date: new Date().toISOString(),
        dateString: formatDate(new Date())
    };

    workoutData.workouts.push(workout);
    incrementExerciseCount(currentExercise.name);
    saveWorkoutData();

    // Re-render exercises to update counts and sorting
    const searchInput = document.getElementById('search');
    const filterSelect = document.getElementById('filter-category');
    renderExercises(filterSelect.value, searchInput.value);

    closeModal();

    // Show success message
    showSuccessMessage(`${currentExercise.emoji} ${currentExercise.name} logged!`);
}

function showSuccessMessage(message) {
    // Create a temporary success notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        font-weight: 600;
        z-index: 2000;
        animation: slideIn 0.3s;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// History view
function updateHistoryView() {
    const dateDisplay = document.getElementById('selected-date');
    dateDisplay.textContent = formatDate(selectedDate);

    const container = document.getElementById('history-list');
    const dateString = formatDate(selectedDate);

    const dayWorkouts = workoutData.workouts.filter(w => w.dateString === dateString);

    if (dayWorkouts.length === 0) {
        container.innerHTML = '<div class="no-workouts">No workouts recorded for this day. Time to hit the gym!</div>';
        return;
    }

    container.innerHTML = '';
    dayWorkouts.forEach(workout => {
        const entry = createHistoryEntry(workout);
        container.appendChild(entry);
    });
}

function createHistoryEntry(workout) {
    const entry = document.createElement('div');
    entry.className = 'history-entry';

    const setsHtml = workout.sets.map((set, i) =>
        `<div class="set-info">Set ${i + 1}: ${set.reps} reps ${set.weight > 0 ? `@ ${set.weight} lbs` : ''}</div>`
    ).join('');

    entry.innerHTML = `
        <h4>${workout.emoji} ${workout.exercise}</h4>
        ${setsHtml}
    `;

    return entry;
}

// Date navigation
document.getElementById('prev-day').addEventListener('click', () => {
    selectedDate.setDate(selectedDate.getDate() - 1);
    updateHistoryView();
});

document.getElementById('next-day').addEventListener('click', () => {
    selectedDate.setDate(selectedDate.getDate() + 1);
    updateHistoryView();
});

document.getElementById('today-btn').addEventListener('click', () => {
    selectedDate = new Date();
    updateHistoryView();
});

// Stats view
function updateStatsView() {
    // Total workouts
    const totalWorkouts = workoutData.workouts.length;
    document.getElementById('total-workouts').textContent = totalWorkouts;

    // Total unique exercises
    const uniqueExercises = new Set(workoutData.workouts.map(w => w.exercise)).size;
    document.getElementById('total-exercises').textContent = uniqueExercises;

    // Current streak
    const streak = calculateStreak();
    document.getElementById('current-streak').textContent = `${streak} day${streak !== 1 ? 's' : ''}`;

    // Top exercises
    renderTopExercises();
}

function calculateStreak() {
    if (workoutData.workouts.length === 0) return 0;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const workoutDates = [...new Set(workoutData.workouts.map(w => w.dateString))].sort().reverse();

    let streak = 0;
    let checkDate = new Date(today);

    for (let dateString of workoutDates) {
        const workoutDate = new Date(dateString);
        const diffDays = Math.floor((checkDate - workoutDate) / (1000 * 60 * 60 * 24));

        if (diffDays === streak) {
            streak++;
        } else {
            break;
        }
    }

    return streak;
}

function renderTopExercises() {
    const container = document.getElementById('top-exercises-list');

    const sortedExercises = Object.entries(workoutData.exerciseCount)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10);

    if (sortedExercises.length === 0) {
        container.innerHTML = '<div class="no-workouts">No exercises logged yet. Start your fitness journey!</div>';
        return;
    }

    container.innerHTML = '';
    sortedExercises.forEach(([name, count]) => {
        const exercise = EXERCISES.find(e => e.name === name);
        const item = document.createElement('div');
        item.className = 'top-exercise-item';
        item.innerHTML = `
            <span class="name">${exercise?.emoji || ''} ${name}</span>
            <span class="count">${count}x</span>
        `;
        container.appendChild(item);
    });
}

// Utility functions
function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); }
        to { transform: translateX(0); }
    }
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(style);
