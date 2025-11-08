<script setup>
import { RouterLink } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { supabase } from '../client/supabase';
import { useRouter } from 'vue-router';

const authStore = useAuthStore();
const router = useRouter();

const signInWithGoogle = async () => {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: window.location.origin,
    },
  });
  if (error) console.error('Erreur de connexion :', error.message);
};

const signOut = async () => {
  await authStore.signOut();
  router.push('/'); 
};
</script>

<template>
  <header class="bg-black p-4 flex items-center justify-between">
    <h1 class="text-pink-500 text-2xl text-center flex-1">Attendo</h1>

  </header>
  <nav class="flex space-x-4 bg-gray-200">
    <RouterLink to="/">Accueil</RouterLink>
    <RouterLink to="/sessions">Sessions</RouterLink>
    <RouterLink to="/about">À propos</RouterLink>

    <button
      v-if="!authStore.user"
      @click="signInWithGoogle"
      class="text-black py-1 rounded ml-auto border border-black"
    >
      Connexion avec Google
    </button>

    <button
      v-else
      @click="signOut"
      class="text-black py-1 rounded ml-auto border border-black"
    >
      Déconnexion
    </button>
  </nav>
</template>