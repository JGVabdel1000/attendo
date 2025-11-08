<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import Breadcrumb from '../components/Breadcrumb.vue';
import {
  fetchAvailableLocaux,
  fetchAssignedLocaux,
  addLocalToEpreuve
} from '../services/locauxService.js';
import Select from '../components/Select.vue';
const route = useRoute();
const sessionId = route.params.id;
const ueCode = route.params.ue;
const eventLabelParam = route.params.epreuve;

const locaux = ref([]);
const assignedLocaux = ref([]);
const newLocal = ref(null);

const loadLocaux = async () => {
  locaux.value = await fetchAvailableLocaux(sessionId, ueCode, eventLabelParam);
};

const loadAssignedLocaux = async () => {
  assignedLocaux.value = await fetchAssignedLocaux(sessionId, ueCode, eventLabelParam);
};

const handleAddLocal = async () => {
  if (!newLocal.value) return;
  await addLocalToEpreuve(sessionId, ueCode, eventLabelParam, newLocal.value);
  newLocal.value = null;
  await loadLocaux();
  await loadAssignedLocaux();
};

onMounted(async () => {
  await loadLocaux();
  await loadAssignedLocaux();
});
</script>

<template>
  <div>
    <Breadcrumb :links="[
      { label: 'Accueil', to: '/' },
      { label: 'Sessions', to: '/sessions' },
      { label: 'Session', to: `/sessions/${sessionId}` },
      { label: 'UE', to: `/sessions/${sessionId}/${ueCode}` },
      { label: 'épreuve', to: '' }
    ]" />

    <h1 class="text-2xl font-bold mb-6">
      Liste des locaux pour {{ eventLabelParam }} - {{ ueCode }}
    </h1>

    <div class="flex flex-wrap justify-start gap-4 mb-8">
      <router-link v-for="local in assignedLocaux" :key="local.id"
        :to="`/sessions/${sessionId}/${ueCode}/${eventLabelParam}/${local.label}`"
        class="relative w-40 h-24 border p-4 rounded shadow-sm hover:shadow transition no-underline text-black">
        <span class="absolute top-2 left-2 text-sm font-medium text-gray-500">
          {{ local.label }}
        </span>
        <div class="mt-6 text-left">
          <label class="text-sm font-semibold">Surveillant:</label>
          <span class="ml-1 text-sm text-gray-700">{{ local.surveillant }}</span>
        </div>
      </router-link>
    </div>


    <Select
      label="Ajouter un local"
      :items="locaux"
      v-model="newLocal"
      placeholder="Sélectionnez un local"
      :displayFn="(room) => `${room.label} (capacité : ${room.capacity})`"
      :getValue="(room) => room.label"
      :getKey="(room) => room.label"
      @submit="handleAddLocal"
    />
  </div>
</template>
