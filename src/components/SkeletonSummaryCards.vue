<script setup lang="ts">
</script>

<template>
  <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 animate-pulse">
    <div v-for="n in 4" :key="n" class="bg-white border border-gray-200 rounded-xl p-4">
      <div class="h-3 w-16 bg-gray-100 rounded mb-2" />
      <div class="h-5 w-20 bg-gray-200 rounded" />
    </div>
  </div>
</template>
