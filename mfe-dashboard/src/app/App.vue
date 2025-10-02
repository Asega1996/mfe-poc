<template>
  <div class="dashboard">
    <div class="dashboard__header">
      <img src="@/assets/imgs/vue-logo.svg" alt="Vue Logo" class="dashboard__logo" />
      <h1 class="dashboard__title">Vue Dashboard MFE</h1>
    </div>

    <p class="dashboard__description">
      This is an application built with Vue 3, designed as a Micro Frontend (MFE).
    </p>

    <button class="dashboard__button" @click="onClick">
      Click me
    </button>
  </div>
</template>

<script lang="ts" setup>
import "./App.scss";

function onClick() {
  alert('This is a micro frontend built with Vue!');
}
</script>