export default function Home() {
  return (
    <main>
      <h1>Link Shortener</h1>
      <form>
        <input type="url" placeholder="Enter URL to shorten" required />
        <button type="submit">Shorten</button>
      </form>
    </main>
  )
}