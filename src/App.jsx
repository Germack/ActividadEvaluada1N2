import Empleados from './components/Empleados'
import Head from './components/Head'
import Parrafo from './components/Parrafo'



function App() {
 return(
  <div>
    <div className='lg:flex lg:p-5 lg:justify-between lg:w-full'>
      <Head />
      <Parrafo />
    </div>
    <Empleados/>
  </div>

 )
}

export default App
