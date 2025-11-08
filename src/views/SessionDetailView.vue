<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { fetchSessionDetails, fetchAvailableUEs, addUEToSession } from '../services/sessionDetailsService';
import Table from '../components/Table.vue';
import Breadcrumb from '../components/Breadcrumb.vue';
import Select from '../components/Select.vue';
const route = useRoute();
const sessionId = route.params.id;
const sessionDetails = ref([]);
const sessionName = ref('');

const availableUEs = ref([]);
const selectedUE = ref(null);

const loadSessionDetails = async () => {
  const { sessionDetails: details, sessionName: name } = await fetchSessionDetails(sessionId);
  sessionDetails.value = details;
  sessionName.value = name;
};

const loadAvailableUEs = async () => {
  availableUEs.value = await fetchAvailableUEs(sessionId);
};

const handleAddUE = async () => {
  if (!selectedUE.value) return;
  const result = await addUEToSession(sessionId, selectedUE.value);
  selectedUE.value = null; 
  await loadSessionDetails(); 
  await loadAvailableUEs(); 
   
};

onMounted(() => {
  loadSessionDetails();
  loadAvailableUEs();
});
</script>

<template>
  <div>
    <Breadcrumb :links="[{ label: 'Accueil', to: '/' }, { label: 'Sessions', to: '/sessions' }, { label: `Session`, to: '' }]" />
    <h1 class="text-2xl font-bold mb-4">Détails de la session {{ sessionName }}</h1>
    
    <Table
      :headers="['UE']"
      :data="sessionDetails"
      :attributes="['ue']"
    >
      <template #row="{ row }">
        <td @click="$router.push(`/sessions/${sessionId}/${row.ue}`)" class="cursor-pointer border border-gray-300 p-2">
          {{ row.ue }}
        </td>
      </template>
    </Table>

    <Select
      label="Ajouter une UE"
      :items="availableUEs"
      v-model="selectedUE"
      placeholder="Sélectionnez une UE"
      :displayFn="(ue) => ue.ue"
      :getValue="(ue) => ue.ue"
      :getKey="(ue) => ue.ue"
      @submit="handleAddUE"
    />
  </div>
</template>
