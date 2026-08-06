import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3001',
  headers: { 'Content-Type': 'application/json' }
})

export default {
  // Read
  getContacts() {
    return api.get('/contacts')
  },
  // Create
  createContact(contact) {
    return api.post('/contacts', contact)
  },
  // Update
  updateContact(id, contact) {
    return api.put(`/contacts/${id}`, contact)
  },
  // Delete
  deleteContact(id) {
    return api.delete(`/contacts/${id}`)
  }
}
