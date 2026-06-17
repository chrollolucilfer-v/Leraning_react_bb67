// function App(){

//   return

// }

// or we can make it arrow function first letter should be uppercase
import ProductInfo from "./components/ProductInfo";

const App = () => {
  const numbers = [1, 2, 3, 4, 5];
  // this is the list we are going to iterate through

  return (
    <div>
      <ProductInfo />
      {numbers}
      {numbers.map((number) => (
        <ul key ={number}>
          <li>{number}</li>
        </ul>

        
      ))}
    </div>
  );
};

// components are independent and reusable bits of code.
// they serve the same purpose as js functions,
// but work in isolation and return html.

export default App;
