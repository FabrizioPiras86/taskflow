import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
})

export const getTasks = (params = {}) => {
  const query = {}
  if (params.status) query.status = params.status
  if (params.priority) query.priority = params.priority
  if (params.search) query.search = params.search
  if (params.sortBy) query.sortBy = params.sortBy
  if (params.direction) query.direction = params.direction
  return api.get('/tasks', { params: query }).then(r => r.data)
}

export const getTask = (id) =>
  api.get(`/tasks/${id}`).then(r => r.data)

export const createTask = (data) =>
  api.post('/tasks', data).then(r => r.data)

export const updateTask = (id, data) =>
  api.put(`/tasks/${id}`, data).then(r => r.data)

export const deleteTask = (id) =>
  api.delete(`/tasks/${id}`)

export const updateTaskStatus = (id, status) =>
  api.patch(`/tasks/${id}/status`, { status }).then(r => r.data)

export const getDashboard = () =>
  api.get('/dashboard').then(r => r.data)
