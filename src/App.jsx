import './App.css';
import MenuItems from './components/MenuItems';
import Title from './components/Title';

function App() {
  return (
    <div className="App">
      <MenuItems item1="Home" item2="About" item4="Contact"/>
      <Title titleName="My Title From App"/> 
    </div>
  );
}

export default App;
