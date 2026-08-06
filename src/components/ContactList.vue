<script setup>
import ContactItem from './ContactItem.vue'

defineProps({
  contacts: {
    type: Array,
    required: true
  },
  loading: {
    type: Boolean,
    default: false
  },
  error: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['edit', 'delete'])
</script>

<template>
  <div class="card">
    <h3>Liste des contacts</h3>

    <p v-if="loading" class="state-msg">Chargement des contacts...</p>
    <p v-else-if="error" class="state-msg error">{{ error }}</p>
    <p v-else-if="contacts.length === 0" class="state-msg">Aucun contact pour le moment.</p>

    <div v-else>
      <ContactItem
        v-for="contact in contacts"
        :key="contact.id"
        :contact="contact"
        @edit="(c) => emit('edit', c)"
        @delete="(c) => emit('delete', c)"
      />
    </div>
  </div>
</template>
