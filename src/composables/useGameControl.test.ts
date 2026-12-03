import assert from 'node:assert/strict';
import test from 'node:test';
import { createPinia, setActivePinia } from 'pinia';
import { useGameControl } from './useGameControl.ts';
import { useGameStore } from '../store/gameStore.ts';

test('结果按钮直接计分且任一侧都能撤销上一局', () => {
  setActivePinia(createPinia());
  const store = useGameStore();
  const { recordRound, undoRound } = useGameControl();

  recordRound('red', 2);
  assert.equal(store.redLevelIndex, 2);
  assert.equal(store.attacker, 'red');
  assert.equal(store.history.length, 1);

  undoRound();
  assert.equal(store.redLevelIndex, 0);
  assert.equal(store.attacker, 'red');
  assert.equal(store.history.length, 0);

  recordRound('blue', 3);
  assert.equal(store.blueLevelIndex, 3);
  assert.equal(store.attacker, 'blue');
  assert.equal(store.history.length, 1);
});

test('游戏结束后忽略新的计分操作', () => {
  setActivePinia(createPinia());
  const store = useGameStore();
  const { recordRound } = useGameControl();

  store.setGameOver(true);
  recordRound('blue', 3);

  assert.equal(store.blueLevelIndex, 0);
  assert.equal(store.history.length, 0);
});

test('重新开局会清空级数、历史和结束状态', () => {
  setActivePinia(createPinia());
  const store = useGameStore();
  const { recordRound, resetGame } = useGameControl();

  recordRound('red', 3);
  recordRound('blue', 2);
  store.setGameOver(true);
  store.setLastTribute({
    type: 'single',
    rankings: { red: [1, 3], blue: [2, 4] },
  });

  resetGame();

  assert.equal(store.redLevelIndex, 0);
  assert.equal(store.blueLevelIndex, 0);
  assert.equal(store.attacker, 'red');
  assert.equal(store.history.length, 0);
  assert.equal(store.lastTribute, null);
  assert.equal(store.isGameOver, false);
});

test('重新开局后可以继续计分', () => {
  setActivePinia(createPinia());
  const store = useGameStore();
  const { recordRound, resetGame } = useGameControl();

  store.setGameOver(true);
  resetGame();
  recordRound('blue', 3);

  assert.equal(store.blueLevelIndex, 3);
  assert.equal(store.attacker, 'blue');
  assert.equal(store.history.length, 1);
  assert.equal(store.isGameOver, false);
});
