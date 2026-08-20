import { FormEvent, useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { predictPrice } from "../api/predictionClient"
import type { PredictionRequest } from "../types/prediction"

const fallbackLocations = ["other"]

const initialForm: PredictionRequest = {
  location: "other",
  carpet_area_sqft: 1000,
  floor_num: 1,
  bathroom: 2,
  balcony: 1,
  furnishing: "Furnished",
  transaction: "Resale",
  ownership: "Freehold",
  facing: "North",
}

export default function PredictionForm() {
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [locations, setLocations] = useState<string[]>(fallbackLocations)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetch("/locations.json")
      .then((r) => r.ok ? r.json() : Promise.reject())
      .then((data) => {
        if (Array.isArray(data) && data.length) setLocations(data)
      })
      .catch(() => setLocations(fallbackLocations))
  }, [])

  const update = (key: keyof PredictionRequest, value: string | number) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    setError("")

    if (!form.location || form.carpet_area_sqft <= 0) {
      setError("Please choose a location and enter a carpet area greater than 0.")
      return
    }

    setLoading(true)
    try {
      const result = await predictPrice(form)
      navigate("/result", { state: { predictedPrice: result.predicted_price } })
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="card form" onSubmit={submit}>
      <div className="grid">
        <label>
          Location
          <select value={form.location} onChange={(e) => update("location", e.target.value)}>
            {locations.map((location) => <option key={location} value={location}>{location}</option>)}
          </select>
        </label>

        <label>
          Carpet Area (sqft)
          <input type="number" min="1" value={form.carpet_area_sqft}
            onChange={(e) => update("carpet_area_sqft", Number(e.target.value))} />
        </label>

        <label>
          Floor
          <input type="number" min="-1" value={form.floor_num}
            onChange={(e) => update("floor_num", Number(e.target.value))} />
        </label>

        <label>
          Bathrooms
          <input type="number" min="0" value={form.bathroom}
            onChange={(e) => update("bathroom", Number(e.target.value))} />
        </label>

        <label>
          Balconies
          <input type="number" min="0" value={form.balcony}
            onChange={(e) => update("balcony", Number(e.target.value))} />
        </label>

        <label>
          Furnishing
          <select value={form.furnishing} onChange={(e) => update("furnishing", e.target.value)}>
            <option>Furnished</option>
            <option>Semi-Furnished</option>
            <option>Unfurnished</option>
            <option>Unknown</option>
          </select>
        </label>

        <label>
          Transaction
          <select value={form.transaction} onChange={(e) => update("transaction", e.target.value)}>
            <option>New Property</option>
            <option>Resale</option>
            <option>Other</option>
          </select>
        </label>

        <label>
          Ownership
          <select value={form.ownership} onChange={(e) => update("ownership", e.target.value)}>
            <option>Freehold</option>
            <option>Leasehold</option>
            <option>Power Of Attorney</option>
            <option>Unknown</option>
          </select>
        </label>

        <label>
          Facing
          <select value={form.facing} onChange={(e) => update("facing", e.target.value)}>
            <option>North</option>
            <option>South</option>
            <option>East</option>
            <option>West</option>
            <option>North-East</option>
            <option>North-West</option>
            <option>South-East</option>
            <option>South-West</option>
            <option>Unknown</option>
          </select>
        </label>
      </div>

      {error && <p className="error">{error}</p>}

      <button disabled={loading}>
        {loading ? "Predicting..." : "Predict House Price"}
      </button>
    </form>
  )
}
