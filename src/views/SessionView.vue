<script setup>
import { ref, onMounted } from 'vue';
import { fetchSessions, addSession } from '../services/listSessionsService';
import Table from '../components/Table.vue';
import Breadcrumb from '../components/Breadcrumb.vue';
import Form from '../components/Form.vue';

const sessions = ref([]);
const loadSessions = async () => {
  sessions.value = await fetchSessions();
};

const handleAddSession = async (sessionName) => {
  if (sessionName.trim() === '') return;
  await addSession(sessionName);
  await loadSessions();
};

onMounted(() => {
  loadSessions();
});
</script>

<template>
  <div>
    <Breadcrumb :links="[{ label: 'Accueil', to: '/' }, { label: 'Sessions', to: '/sessions' }]" />

    <h1 class="text-2xl font-bold mb-4">Sessions</h1>
    <Table :headers="['Session']" :data="sessions" :attributes="['label']">
      <template #row="{ row }">
        <td @click="$router.push(`/sessions/${row.id}`)">
          {{ row.label }}
        </td>
      </template>
    </Table>

    <Form
      label="Ajouter une session"
      inputId="sessionName"
      placeholder="Nom de la session"
      buttonText="Ajouter"
      :action="handleAddSession"
    />

  </div>
</template>