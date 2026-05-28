// Okta token generation — fill in your credentials via environment variables
// VITE_OKTA_TOKEN_URL, VITE_OKTA_CLIENT_ID, VITE_OKTA_CLIENT_SECRET, VITE_OKTA_SCOPE

export async function getToken() {
  const url = import.meta.env.VITE_OKTA_TOKEN_URL
  const clientId = import.meta.env.VITE_OKTA_CLIENT_ID
  const clientSecret = import.meta.env.VITE_OKTA_CLIENT_SECRET
  const scope = import.meta.env.VITE_OKTA_SCOPE

  if (!url || !clientId || !clientSecret) {
    throw new Error('Okta credentials not configured. Check your .env file.')
  }

  const body = new URLSearchParams({
    grant_type: 'client_credentials',
    scope: scope ?? '',
  })

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Authorization: `Basic ${btoa(`${clientId}:${clientSecret}`)}`,
    },
    body,
  })

  if (!response.ok) {
    const text = await response.text()
    throw new Error(`Okta token request failed: ${response.status} ${text}`)
  }

  const data = await response.json()
  return data.access_token
}
