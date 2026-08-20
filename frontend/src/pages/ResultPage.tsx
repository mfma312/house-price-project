import { Link, useLocation } from "react-router-dom"

export default function ResultPage() {
  const location = useLocation()
  const predictedPrice = location.state?.predictedPrice as number | undefined

  if (predictedPrice === undefined) {
    return (
      <main className="container">
        <div className="card">
          <h2>No prediction found</h2>
          <Link to="/">Back to prediction form</Link>
        </div>
      </main>
    )
  }

  return (
    <main className="container">
      <div className="card result">
        <p className="eyebrow">Prediction complete</p>
        <h1>Estimated Property Price</h1>
        <div className="price">
          ₹ {predictedPrice.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
        </div>
        <p>This is a machine-learning estimate, not a guaranteed market price.</p>
        <Link className="button-link" to="/">Make another prediction</Link>
      </div>
    </main>
  )
}
