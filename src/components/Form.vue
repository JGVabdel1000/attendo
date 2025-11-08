<template>
  <div>
    <!-- Titre du formulaire -->
    <label :for="inputId" class="block mb-2">{{ label }}</label>

    <!-- Champ de saisie -->
    <input
      :id="inputId"
      v-model="inputValue"
      type="text"
      class="border border-gray-300 p-2 rounded w-full"
      :placeholder="placeholder"
    />

    <!-- Bouton d'action -->
    <button
      @click="handleAction"
      class="mt-2 bg-blue-500 text-white px-4 py-2 rounded"
    >
      {{ buttonText }}
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const { label, inputId, placeholder, buttonText, action } = defineProps({
  label: { type: String, required: true },
  inputId: { type: String, required: true },
  placeholder: { type: String, required: true },
  buttonText: { type: String, required: true },
  action: { type: Function, required: true },
});
const inputValue = ref('');

const handleAction = () => {
  if (inputValue.value.trim()) {
    // Appeler la fonction d'action passée en prop
    action(inputValue.value);
    inputValue.value = ''; // Réinitialiser l'entrée après l'action
  }
};
</script>
