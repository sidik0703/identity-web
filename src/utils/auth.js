import axios from 'axios'

export async function checkLoginStatus() {
  try {
    const response = await axios.get('https://boltara.dsitechlab.com/identity/server.php/me', {
      withCredentials: true,
    })
    return response.data
  } catch (err) {
    return null
  }
}
