const API_BASE_URL = (
  import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:5000' : '')
).replace(/\/+$/, '')

export async function postJson(path, data) {
  let response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
  } catch {
    throw new Error('Unable to reach the server. Please try again later.')
  }

  let result
  try {
    result = await response.json()
  } catch {
    throw new Error('The server returned an invalid response. Please try again later.')
  }

  if (!response.ok || !result.success) {
    throw new Error(result.message || 'Your request could not be completed. Please try again.')
  }
  return result
}
