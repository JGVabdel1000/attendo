<script setup>
import Header from './components/Header.vue'; 
import { RouterView } from 'vue-router';
import { useAuthStore } from './stores/auth';
import { onMounted } from 'vue';

const authStore = useAuthStore();

onMounted(() => {
  authStore.fetchUser(); 
});
</script>

<template>
  <main >
    <Header/>
    <RouterView /> 
  </main>
</template>
