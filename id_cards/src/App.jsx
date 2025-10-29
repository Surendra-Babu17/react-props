import Food from './components/Food';
import './App.css';
import burger from './assets/Burger.jpeg'
import pizza from './assets/pizza.jpeg'
import veg from './assets/vegtables.jpg'
function App() {
  return (
    <>
      <h1 className='tittle'>🍔 Food Court 🍕</h1>
      <div className='food-container'>
      <Food name="Burger" img={burger} type="chicken Burger" cost="260" Hotel="SITHARA" Rting="★★★★★"/>
      <Food name="Pizza" img={pizza} type="Veg Pizza" cost="210" Hotel="Bavarchi" Rting="★★★★"/> 
      <Food name="vegtables" img={veg} type="Natural Vegtables" cost="530" Hotel="Hyderbad Market" Rting="★★★★★"/>
      </div>
    </>
  );
}

export default App;
