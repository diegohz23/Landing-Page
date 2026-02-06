import { Header } from "./components/header"

function App() {
   return (
    <main className= 'border border-White w-[375px] m-auto'>
     <section className='bg-gray-500 p-6 h-[420px]'>
    <Header/>
     </section>
     <img src="/public/images/illustration-intro.png" alt="intro illustration" />
    <img src="/public/images/bg-curvy-mobile.svg" alt="bg curvy mobile" />
    </main>
  )
}

export default App
