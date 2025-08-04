let score = 0;
let pointsPerClick = 1;
let upgradeCost = 10;
let pointsPerMinute = 0;
let passiveUpgradeCost = 50;
let passiveIncomeInterval = null;


const scoreDisplay = document.getElementById('score');
const tapButton = document.getElementById('tapButton');
const upgradeButton = document.getElementById('upgradeButton');
const passiveUpgradeButton = document.getElementById('passiveUpgradeButton');

function updateDisplay() {
    scoreDisplay.textContent = score;
    updateButton(upgradeButton, upgradeCost);
    updateButton(passiveUpgradeButton, passiveUpgradeCost);
}

function updateButton(button, cost) {
    button.querySelector('.price').textContent = cost;
    if (score < cost) {
        button.classList.add('locked');
        button.disabled = true;
    } else {
        button.classList.remove('locked');
        button.disabled = false;
    }
}

function clickButton(button, cost, action) {
    if (score >= cost) {
        score -= cost;
        action();
        updateDisplay();
    } else {
        alert("Недостаточно очков!");
    }
}

function startPassiveIncome() {
    if (!passiveIncomeInterval) {
        passiveIncomeInterval = setInterval(() => {
            score += pointsPerMinute;
            updateDisplay();
        }, 60000);
    }
}

tapButton.addEventListener('click', () => {
    score += pointsPerClick;
    updateDisplay();
});

upgradeButton.addEventListener('click', () => {
    clickButton(upgradeButton, upgradeCost, () => {
        pointsPerClick++;
        upgradeCost *= 2;
    });
});

passiveUpgradeButton.addEventListener('click', () => {
    clickButton(passiveUpgradeButton, passiveUpgradeCost, () => {
        pointsPerMinute++;
        passiveUpgradeCost *= 2;
        startPassiveIncome();
    });
});

function loadGame() {
    score = parseInt(localStorage.getItem('clickerGameScore')) || 0;
    pointsPerClick = parseInt(localStorage.getItem('clickerGamePointsPerClick')) || 1;
    upgradeCost = parseInt(localStorage.getItem('clickerGameUpgradeCost')) || 10;
    pointsPerMinute = parseInt(localStorage.getItem('clickerGamePointsPerMinute')) || 0;
    passiveUpgradeCost = parseInt(localStorage.getItem('clickerGamePassiveUpgradeCost')) || 50;

    if (pointsPerMinute > 0 && !passiveIncomeInterval) {
        startPassiveIncome();
    }
    updateDisplay();
}

function saveGame() {
    localStorage.setItem('clickerGameScore', score);
    localStorage.setItem('clickerGamePointsPerClick', pointsPerClick);
    localStorage.setItem('clickerGameUpgradeCost', upgradeCost);
    localStorage.setItem('clickerGamePointsPerMinute', pointsPerMinute);
    localStorage.setItem('clickerGamePassiveUpgradeCost', passiveUpgradeCost);
}

window.addEventListener('load', loadGame);
setInterval(saveGame, 5000);

updateDisplay();



