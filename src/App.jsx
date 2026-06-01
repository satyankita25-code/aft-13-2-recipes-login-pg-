import './App.css'
import Card from './components/Card'
import { data } from './data/data'


function App() {

  return (
    <>

      {
        data.map((item) => (
          <Card
            isPopular={item.isPopular}
            tag={item.tag}
            price={item.price}
            users={item.users}
            pojects={item.projects}
            type={item.type}
          />
        ))
      }

      

    </>
  )
}

export default App