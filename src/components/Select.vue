<script setup>
import { defineProps, defineEmits } from 'vue';

const props = defineProps({
  label: String,
  items: Array,
  modelValue: [String, Number],  // ou tout autre type selon les éléments
  placeholder: String,
  displayFn: Function,  
  getValue: Function,   
  getKey: Function,    
});

const emit = defineEmits(['update:modelValue', 'submit']);

const handleChange = (value) => {
  emit('update:modelValue', value);
};

const handleSubmit = () => {
  emit('submit');
};
</script>

<template>
  <div class="flex items-center gap-2 mb-6">
    <label :for="label" class="font-semibold">{{ label }}</label>
    <select
      :value="modelValue"
      @change="handleChange($event.target.value)"
      class="border border-gray-300 p-2 rounded w-full"
    >
      <option disabled value="">{{ placeholder }}</option>
      <option v-for="item in items" :key="getKey(item)" :value="getValue(item)">
        {{ displayFn(item) }}
      </option>
    </select>
    <button @click="handleSubmit" class="bg-blue-500 text-white px-4 py-2 rounded">
      Ajouter
    </button>
  </div>
</template>
