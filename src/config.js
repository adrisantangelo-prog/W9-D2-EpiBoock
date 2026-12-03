// Unico punto del progetto in cui si leggono URL e token.
export const COMMENTS_URL = 'https://striveschool-api.herokuapp.com/api/comments/'

export const TOKEN = import.meta.env.VITE_API_TOKEN

export const authHeaders = () => ({
  Authorization: `Bearer ${TOKEN}`,
})