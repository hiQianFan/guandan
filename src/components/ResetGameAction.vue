<script setup lang="ts">
import { computed } from 'vue';
import { RefreshCw } from 'lucide-vue-next';
import { useGameStore } from '../store/gameStore';
import { useGameControl } from '../composables/useGameControl';

const store = useGameStore();
const { resetGame } = useGameControl();

const canReset = computed(() => store.history.length > 0 || store.isGameOver);

function handleReset() {
  if (!canReset.value) return;
  resetGame();
}
</script>

<template>
  <button
    type="button"
    class="reset-game inline-flex items-center gap-1.5 rounded px-1.5 py-1 font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 disabled:cursor-not-allowed"
    :class="
      store.isGameOver
        ? 'text-neutral-300 hover:text-neutral-100'
        : 'text-neutral-500 hover:text-neutral-300 disabled:text-neutral-700 disabled:hover:text-neutral-700'
    "
    :disabled="!canReset"
    :aria-label="store.isGameOver ? '重新开局，开始新的一局' : '重新开局，清空双方级数与历史'"
    @click="handleReset"
  >
    <RefreshCw class="size-3.5 shrink-0" aria-hidden="true" />
    <span>重新开局</span>
  </button>
</template>
