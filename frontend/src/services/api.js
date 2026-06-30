import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

const client = axios.create({ baseURL: API, timeout: 30000 });

export const tasksApi = {
  list: () => client.get('/tasks').then((r) => r.data),
  create: (payload) => client.post('/tasks', payload).then((r) => r.data),
  update: (id, payload) => client.put(`/tasks/${id}`, payload).then((r) => r.data),
  remove: (id) => client.delete(`/tasks/${id}`).then((r) => r.data),
};

export const dashboardApi = {
  get: () => client.get('/dashboard').then((r) => r.data),
};

export const analyticsApi = {
  get: () => client.get('/analytics').then((r) => r.data),
};

export const planApi = {
  generate: (task_id) => client.post('/generate-plan', { task_id }).then((r) => r.data),
};

export const seedApi = {
  seed: () => client.post('/seed').then((r) => r.data),
};

// Streaming chat via fetch + EventSource-like SSE
export async function streamChat(message, sessionId, onDelta, onDone) {
  const resp = await fetch(`${API}/chat/stream`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, session_id: sessionId }),
  });
  if (!resp.body) {
    onDone?.();
    return;
  }
  const reader = resp.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const parts = buffer.split('

');
    buffer = parts.pop() || '';
    for (const part of parts) {
      const line = part.trim();
      if (!line.startsWith('data:')) continue;
      try {
        const data = JSON.parse(line.slice(5).trim());
        if (data.delta) onDelta?.(data.delta);
        if (data.done) onDone?.(data.session_id);
      } catch {}
    }
  }
  onDone?.();
}
