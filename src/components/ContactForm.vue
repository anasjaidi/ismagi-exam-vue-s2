<script setup>
import { ref, watch, computed } from 'vue'

const props = defineProps({
  editingContact: {
    type: Object,
    default: null
  },
  submitting: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['create', 'update', 'cancel-edit'])

const form = ref({ name: '', email: '', phone: '' })
const errors = ref({ name: '', email: '', phone: '' })

const isEditing = computed(() => !!props.editingContact)

// Pre-fill form when a contact is selected for editing
watch(
  () => props.editingContact,
  (contact) => {
    if (contact) {
      form.value = { name: contact.name, email: contact.email, phone: contact.phone }
    } else {
      form.value = { name: '', email: '', phone: '' }
    }
    errors.value = { name: '', email: '', phone: '' }
  },
  { immediate: true }
)

function validate() {
  errors.value = { name: '', email: '', phone: '' }
  let valid = true

  if (!form.value.name.trim()) {
    errors.value.name = 'Le nom est requis.'
    valid = false
  }

  if (!form.value.email.trim()) {
    errors.value.email = "L'email est requis."
    valid = false
  } else {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(form.value.email.trim())) {
      errors.value.email = "Format d'email invalide."
      valid = false
    }
  }

  if (!form.value.phone.trim()) {
    errors.value.phone = 'Le téléphone est requis.'
    valid = false
  }

  return valid
}

function resetForm() {
  form.value = { name: '', email: '', phone: '' }
  errors.value = { name: '', email: '', phone: '' }
}

function handleSubmit() {
  if (!validate()) return

  const payload = {
    name: form.value.name.trim(),
    email: form.value.email.trim(),
    phone: form.value.phone.trim()
  }

  if (isEditing.value) {
    emit('update', props.editingContact.id, payload)
  } else {
    emit('create', payload)
    resetForm()
  }
}

function handleCancel() {
  resetForm()
  emit('cancel-edit')
}

defineExpose({ resetForm })
</script>

<template>
  <div class="card">
    <h3>{{ isEditing ? 'Modifier le contact' : 'Ajouter un contact' }}</h3>
    <form @submit.prevent="handleSubmit" novalidate>
      <div class="form-group">
        <label for="name">Nom</label>
        <input
          id="name"
          v-model="form.name"
          type="text"
          :class="{ invalid: errors.name }"
          placeholder="Ex: Jean Dupont"
        />
        <p v-if="errors.name" class="error-text">{{ errors.name }}</p>
      </div>

      <div class="form-group">
        <label for="email">Email</label>
        <input
          id="email"
          v-model="form.email"
          type="text"
          :class="{ invalid: errors.email }"
          placeholder="Ex: jean.dupont@example.com"
        />
        <p v-if="errors.email" class="error-text">{{ errors.email }}</p>
      </div>

      <div class="form-group">
        <label for="phone">Téléphone</label>
        <input
          id="phone"
          v-model="form.phone"
          type="text"
          :class="{ invalid: errors.phone }"
          placeholder="Ex: 0612345678"
        />
        <p v-if="errors.phone" class="error-text">{{ errors.phone }}</p>
      </div>

      <div class="form-actions">
        <button type="submit" class="btn btn-primary" :disabled="submitting">
          {{ submitting ? 'Enregistrement...' : isEditing ? 'Enregistrer' : 'Ajouter' }}
        </button>
        <button v-if="isEditing" type="button" class="btn btn-secondary" @click="handleCancel">
          Annuler
        </button>
      </div>
    </form>
  </div>
</template>
