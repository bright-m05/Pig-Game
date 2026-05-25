'use strict';

// ============================
// Constants
// ============================
const WINNING_SCORE = 100;
const DICE_SRC_PREFIX = 'img/dice-';

// ============================
// DOM Elements (cached)
// ============================
const elements = {
  player0: document.querySelector('.player--0'),
  player1: document.querySelector('.player--1'),
  score0: document.getElementById('score--0'),
  score1: document.getElementById('score--1'),
  current0: document.getElementById('current--0'),
  current1: document.getElementById('current--1'),
  dice: document.querySelector('.dice'),
  btnNew: document.querySelector('.btn--new'),
  btnRoll: document.querySelector('.btn--roll'),
  btnHold: document.querySelector('.btn--hold'),
};

// ============================
// Game state
// ============================
const state = {
  scores: [0, 0],
  currentScore: 0,
  activePlayer: 0,
  playing: true,
};

// ============================
// Helper: get current score element
// ============================
const getCurrentElement = () =>
  document.getElementById(`current--${state.activePlayer}`);

// ============================
// Game functions
// ============================

/** Initialize/reset the game to starting conditions */
const init = function () {
  state.scores = [0, 0];
  state.currentScore = 0;
  state.activePlayer = 0;
  state.playing = true;

  elements.score0.textContent = 0;
  elements.score1.textContent = 0;
  elements.current0.textContent = 0;
  elements.current1.textContent = 0;

  elements.dice.classList.add('hidden');

  elements.player0.classList.remove('player--winner');
  elements.player1.classList.remove('player--winner');
  elements.player0.classList.add('player--active');
  elements.player1.classList.remove('player--active');
};

/** Switch to the other player */
const switchPlayer = function () {
  state.currentScore = 0;
  getCurrentElement().textContent = state.currentScore;

  state.activePlayer = state.activePlayer === 0 ? 1 : 0;

  elements.player0.classList.toggle('player--active');
  elements.player1.classList.toggle('player--active');
};

/** End the game and declare the winner */
const declareWinner = function () {
  state.playing = false;
  elements.dice.classList.add('hidden');

  const winnerEl = document.querySelector(`.player--${state.activePlayer}`);
  winnerEl.classList.add('player--winner');
  winnerEl.classList.remove('player--active');
};

/** Roll the dice and update current score or switch player */
const handleRollDice = function () {
  if (!state.playing) return;

  const diceValue = Math.trunc(Math.random() * 6) + 1;

  elements.dice.classList.remove('hidden');
  elements.dice.src = `${DICE_SRC_PREFIX}${diceValue}.png`;

  if (diceValue !== 1) {
    state.currentScore += diceValue;
    getCurrentElement().textContent = state.currentScore;
  } else {
    switchPlayer();
  }
};

/** Hold the current score and check for a winner */
const handleHold = function () {
  if (!state.playing) return;

  // Add current score to active player's total
  state.scores[state.activePlayer] += state.currentScore;
  document.getElementById(`score--${state.activePlayer}`).textContent =
    state.scores[state.activePlayer];

  if (state.scores[state.activePlayer] >= WINNING_SCORE) {
    declareWinner();
  } else {
    switchPlayer();
  }
};

// ============================
// Event listeners
// ============================
elements.btnRoll.addEventListener('click', handleRollDice);
elements.btnHold.addEventListener('click', handleHold);
elements.btnNew.addEventListener('click', init);

// Initialize the game on page load
init();
