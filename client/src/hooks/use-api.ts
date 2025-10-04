// src/hooks/use-api.ts
import { useState } from 'react'

export function useApi<T>() {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const execute = async (url: string, options: RequestInit = {}) => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      })

      if (!response.ok) {
        throw new Error(`خطا: ${response.status}`)
      }

      const result = await response.json()
      setData(result)
      return result
    } catch (err) {
      const message = err instanceof Error ? err.message : 'خطای ناشناخته'
      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  return { data, loading, error, execute }
}