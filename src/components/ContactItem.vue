<script setup>
defineProps({
  contact: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['edit', 'delete'])
</script>

<template>
  <div class="contact-item">
    <div class="contact-info">
      <strong>{{ contact.name }}</strong>
      <span>{{ contact.email }}</span>
      <span>{{ contact.phone }}</span>
    </div>
    <div class="contact-actions">
      <button class="btn btn-warning" @click="emit('edit', contact)">Modifier</button>
      <button class="btn btn-danger" @click="emit('delete', contact)">Supprimer</button>
    </div>
  </div>
</template>
