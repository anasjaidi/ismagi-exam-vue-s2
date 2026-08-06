<script setup>
import { ref, onMounted } from 'vue'
import ContactForm from './components/ContactForm.vue'
import ContactList from './components/ContactList.vue'
import contactsApi from './services/api.js'

const contacts = ref([])
const loading = ref(false)
const error = ref('')
const submitting = ref(false)

const editingContact = ref(null)
const contactPendingDelete = ref(null)

const toast = ref({ show: false, message: '', type: 'success' })
let toastTimer = null

function showToast(message, type = 'success') {
  toast.value = { show: true, message, type }
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value.show = false
  }, 2500)
}

// Read: fetch contacts on mount
async function fetchContacts() {
  loading.value = true
  error.value = ''
  try {
    const res = await contactsApi.getContacts()
    contacts.value = res.data
  } catch (err) {
    error.value = "Erreur lors du chargement des contacts. Vérifiez que json-server est lancé (port 3000)."
  } finally {
    loading.value = false
  }
}

onMounted(fetchContacts)

// Create
async function handleCreate(payload) {
  submitting.value = true
  try {
    const res = await contactsApi.createContact(payload)
    contacts.value.push(res.data)
    showToast('Contact ajouté avec succès.', 'success')
  } catch (err) {
    showToast("Erreur lors de l'ajout du contact.", 'error')
  } finally {
    submitting.value = false
  }
}

// Update
async function handleUpdate(id, payload) {
  submitting.value = true
  try {
    const res = await contactsApi.updateContact(id, payload)
    const index = contacts.value.findIndex((c) => c.id === id)
    if (index !== -1) contacts.value[index] = res.data
    editingContact.value = null
    showToast('Contact modifié avec succès.', 'success')
  } catch (err) {
    showToast('Erreur lors de la modification du contact.', 'error')
  } finally {
    submitting.value = false
  }
}

function startEdit(contact) {
  editingContact.value = contact
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function cancelEdit() {
  editingContact.value = null
}

// Delete
function requestDelete(contact) {
  contactPendingDelete.value = contact
}

function cancelDelete() {
  contactPendingDelete.value = null
}

async function confirmDelete() {
  const contact = contactPendingDelete.value
  if (!contact) return
  try {
    await contactsApi.deleteContact(contact.id)
    contacts.value = contacts.value.filter((c) => c.id !== contact.id)
    showToast('Contact supprimé.', 'success')
  } catch (err) {
    showToast('Erreur lors de la suppression du contact.', 'error')
  } finally {
    contactPendingDelete.value = null
  }
}
</script>

<template>
  <h1>Gestionnaire de Contacts</h1>

  <ContactForm
    :editing-contact="editingContact"
    :submitting="submitting"
    @create="handleCreate"
    @update="handleUpdate"
    @cancel-edit="cancelEdit"
  />

  <ContactList
    :contacts="contacts"
    :loading="loading"
    :error="error"
    @edit="startEdit"
    @delete="requestDelete"
  />

  <!-- Delete confirmation modal -->
  <div v-if="contactPendingDelete" class="modal-overlay" @click.self="cancelDelete">
    <div class="modal-box">
      <h3>Confirmer la suppression</h3>
      <p>Voulez-vous vraiment supprimer <strong>{{ contactPendingDelete.name }}</strong> ?</p>
      <div class="form-actions">
        <button class="btn btn-danger" @click="confirmDelete">Supprimer</button>
        <button class="btn btn-secondary" @click="cancelDelete">Annuler</button>
      </div>
    </div>
  </div>

  <!-- Toast notification -->
  <div v-if="toast.show" class="toast" :class="toast.type">{{ toast.message }}</div>
</template>
