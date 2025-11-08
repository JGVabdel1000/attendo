<script setup>
defineProps({
  headers: Array,
  data: Array,
  attributes: Array,
});
</script>

<template>
  <table class="table-auto border-collapse border border-gray-300 w-full">
    <thead>
      <tr>
        <th v-for="header in headers" :key="header" class="border border-gray-300 p-2">
          {{ header }}
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(row, index) in data" :key="index" class="hover:bg-gray-100">
        <slot name="row" :row="row" />
      </tr>
    </tbody>
  </table>
</template>