<template>
  <div class="dashboard">
    <div class="dashboard__header">
      <img src="@/assets/imgs/vue-logo.svg" alt="Vue Logo" class="dashboard__logo" />
      <h1 class="dashboard__title">Vue Dashboard MFE</h1>
    </div>

    <p class="dashboard__description">
      This is an application built with Vue 3, designed as a Micro Frontend (MFE).
    </p>

    <div class="dashboard__buttons">
      <button class="dashboard__button" @click="incrementByClick">
        Increment
      </button>

      <button
        v-if="counterValue > 0"
        class="dashboard__button dashboard__button--reset"
        @click="resetCounterValue"
      >
        Reset
      </button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useStore } from "@/composables/useStore";
import { incrementCounter, resetCounter } from "@/store/slices/counter";
import { ref } from "vue";
import "./App.scss";


const store = useStore();
const counterValue = ref(store.getState().counter.count);

const incrementByClick = () => {
  store.dispatch(incrementCounter());
  counterValue.value = store.getState().counter.count;
};

const resetCounterValue = () => {
  store.dispatch(resetCounter());
  counterValue.value = store.getState().counter.count;
};

</script>