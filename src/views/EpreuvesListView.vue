<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Breadcrumb from '../components/Breadcrumb.vue';
import { fetchEpreuvesByUE, addEpreuveToUE } from '../services/epreuveService';
import Form from '../components/Form.vue';
const route = useRoute();
const sessionId = route.params.id;
const ueCode = route.params.ue;

const sessionName = ref('');
const epreuves = ref([]);

const loadEpreuves = async () => {
  const { epreuves: list, sessionName: name } = await fetchEpreuvesByUE(sessionId, ueCode);
  epreuves.value = list;
  sessionName.value = name;
};

const handleAddEpreuve = async (newEpreuve) => {
  if (newEpreuve.trim() === '') return;
  await addEpreuveToUE(sessionId, ueCode, newEpreuve.trim());
  await loadEpreuves();
};

onMounted(() => {
  loadEpreuves();
});
</script>

<template>
  <div>
    <Breadcrumb :links="[
      { label: 'Accueil', to: '/' },
      { label: 'Sessions', to: '/sessions' },
      { label: `Session`, to: `/sessions/${sessionId}` },
      { label: `UE`, to: '' }
    ]" />

    <h1 class="text-2xl font-bold mb-6">
      Liste des épreuves de {{ ueCode }}
      <span class="text-gray-600">(session : {{ sessionName }})</span>
    </h1>

   
    <div class="flex flex-wrap justify-start gap-x-4 gap-y-4 mb-6">
      <router-link
        v-for="epreuve in epreuves"
        :key="epreuve.id"
        :to="`/sessions/${sessionId}/${ueCode}/${epreuve.label}`"
        class="w-40 border text-center p-2 rounded shadow-sm hover:shadow transition no-underline text-black"
      >
        <h2 class="text-base font-semibold mb-8">{{ epreuve.label }}</h2>
      </router-link>
    </div>

    <Form
      label="Ajouter une épreuve"
      inputId="epreuveName"
      placeholder="Nom de l'épreuve"
      buttonText="Créer"
      :action="handleAddEpreuve"
    />
  </div>
</template>
