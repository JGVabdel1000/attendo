<script setup>
import { useAuthStore } from '../stores/auth';

const authStore = useAuthStore();
</script>

<template>
  <div class="p-4">
    <div v-if="authStore.user">
      <p>Bienvenue, {{ authStore.user.email }}</p>
    </div>
    <div v-else>
      <p>Veuillez vous connecter pour accéder au contenu.</p>
    </div>
  </div>
</template>