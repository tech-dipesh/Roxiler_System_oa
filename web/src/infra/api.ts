import axios from "axios"
export const api = axios.create({ baseURL: import.meta.env.VITE_API ?? "http://localhost:3000", withCredentials: true, timeout: 15000 })
type ApiError = { error?: string | { fieldErrors?: Record<string, string[] | undefined> } }
export const errorText = (err: unknown) => {
  if (!axios.isAxiosError<ApiError>(err)) return "Something went wrong, please try again"
  if (!err.response) return err.code === "ECONNABORTED" ? "The request timed out, please try again" : "Cannot reach the server, check that the api is running"
  const message = err.response.data.error
  if (typeof message === "string") return message
  return Object.values(message?.fieldErrors ?? {}).flat()[0] ?? "Something went wrong, please try again"
}
