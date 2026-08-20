import PredictionForm from "../components/PredictionForm"

export default function HomePage() {
  return (
    <main className="container">
      <section className="hero">
        <p className="eyebrow">Machine Learning • FastAPI • React</p>
        <h1>House Price Predictor</h1>
        <p>Enter property details and get an estimated price from the trained regression model.</p>
      </section>
      <PredictionForm />
    </main>
  )
}
