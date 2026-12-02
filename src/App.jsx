import MyNav from './components/MyNav'
import Welcome from './components/Welcome'
import AllTheBooks from './components/AllTheBooks'
import MyFooter from './components/MyFooter'

function App() {
  return (
    <>
      <MyNav />
      <Welcome title="Benvenuti in EpiBooks!" subtitle="Il catalogo dei libri fantasy" />
      <AllTheBooks />
      <MyFooter />
    </>
  )
}

export default App