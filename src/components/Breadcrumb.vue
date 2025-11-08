<script setup>
defineProps({
  links: Array, 
});
</script>

<template>
  <nav class="text-sm text-gray-500 mb-4">
    <ul class="flex space-x-2">
      <li v-for="(link, index) in links" :key="index">
        <template v-if="index < links.length - 1">
          <router-link :to="link.to" class="text-blue-500 hover:underline">
            {{ link.label }}
          </router-link>
          <span>></span>
        </template>
        <template v-else>
          <span>{{ link.label }}</span>
        </template>
      </li>
    </ul>
  </nav>
</template>