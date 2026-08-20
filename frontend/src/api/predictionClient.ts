import type { PredictionRequest, PredictionResponse } from "../types/prediction"

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000"

export async function predictPrice(payload: PredictionRequest): Promise<PredictionResponse> {
  const response = await fetch(`${API_BASE_URL}/predict`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    const body = await response.json().catch(() => ({}))
    throw new Error(body.detail?.[0]?.msg || "Prediction request failed.")
  }

  return response.json()
}
