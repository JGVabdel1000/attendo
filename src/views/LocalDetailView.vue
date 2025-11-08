<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import Breadcrumb from '../components/Breadcrumb.vue';
import Table from '../components/Table.vue';
import {
    fetchEtudiantsInscrits,
    fetchSupervisorForLocal,
    updateSupervisorForLocal,
    togglePresence,
    fetchPresenceStatus
} from '../services/LocalDetailService.js';
import Form from '../components/Form.vue';
const route = useRoute();
const sessionId = route.params.id;
const ueCode = route.params.ue;
const eventLabel = route.params.epreuve;
const localLabel = route.params.localLabel;

const supervisor = ref('');
const students = ref([]);
const presentStudentIds = ref(new Set());

const headers = ['Matricule', 'Groupe', 'Nom', 'Prénom'];
const attributes = ['matricule', 'group', 'nom', 'prenom'];

const loadSupervisor = async () => {
    supervisor.value = await fetchSupervisorForLocal(sessionId, ueCode, eventLabel, localLabel) || 'Non défini';
};

const loadStudents = async () => {
    students.value = await fetchEtudiantsInscrits(ueCode);
    const present = await fetchPresenceStatus(sessionId, ueCode, eventLabel, localLabel);
    presentStudentIds.value = new Set(present);
};

const handleTogglePresence = async (student) => {
    const isPresent = presentStudentIds.value.has(student.matricule);
    await togglePresence(sessionId, ueCode, eventLabel, localLabel, student.matricule, !isPresent);
    if (isPresent) {
        presentStudentIds.value.delete(student.matricule);
    } else {
        presentStudentIds.value.add(student.matricule);
    }
};

const handleSetSupervisor = async (supervisorName) => {
    if (!supervisorName) return;
    await updateSupervisorForLocal(sessionId, ueCode, eventLabel, localLabel, supervisorName);
    supervisor.value = supervisorName;
};

onMounted(async () => {
    await loadSupervisor();
    await loadStudents();
});
</script>

<template>
    <div>
        <Breadcrumb :links="[
            { label: 'Accueil', to: '/' },
            { label: 'Sessions', to: '/sessions' },
            { label: 'Session' , to: `/sessions/${sessionId}` },
            { label: 'UE', to: `/sessions/${sessionId}/${ueCode}` },
            { label: 'Épreuve ', to: `/sessions/${sessionId}/${ueCode}/${eventLabel}` },
            { label: 'Local', to: '' }
        ]" />

        <h1 class="text-2xl font-bold mb-4">
            Prise des présences du local {{ localLabel }} par {{ supervisor }}
        </h1>

        <Form
          label="Choisir / modifier le surveillant"
          inputId="supervisorName"
          :placeholder="supervisor || 'Nom du surveillant'"
          :buttonText="'Définir le surveillant'"
          :action="handleSetSupervisor"
        />
        <Table :headers="headers" :data="students" :attributes="attributes">
            <template #row="{ row }">
                <td v-for="attr in attributes" :key="attr" class="border border-gray-300 p-2"
                    :class="{ 'bg-green-100': presentStudentIds.has(row.matricule) }"
                    @click="handleTogglePresence(row)">
                    {{ row[attr] }}
                </td>
            </template>
        </Table>

    </div>
</template>
