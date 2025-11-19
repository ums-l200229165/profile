import '../styles/globals.css'
import Navbar from '../components/Navbar'

export default function App({Component, pageProps}){
  return (
    <>
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Component {...pageProps} />
      </main>
    </>
  )
}
