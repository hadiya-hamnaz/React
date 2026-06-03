      import 'bootstrap/dist/css/bootstrap.min.css';
      import Card from "./components/Card";
      import Hello from "./components/Hello";
      import AppNavbar from './components/navbar';
      import AppCarousel from './components/Caruosel';
      import { BrowserRouter, Route, Routes } from 'react-router-dom';
      import Counter from './components/Counter';
      import Child from './components/Child';
      import UseEffectCounter from './components/UseEffectCounter';
import UseEffectFetch from './components/UseEffectFetch';


      function App(){

        const course="MERN";

          return(

            <div>
            <BrowserRouter>
                <AppNavbar/>
                  <AppCarousel/>
              <Routes>

                  <Route path="/hello" element={<Hello />} />
                  <Route path="/card" element={ <Card/>} />
                  <Route path="/count" element={ <Counter/>} />
                  <Route path="/child" element={ <Child fullstack={course}/>} />
                  <Route path="/UseEffectCounter" element={<UseEffectCounter/>}/>
                  <Route path="/UseEffectFetch" element={<UseEffectFetch/>}/>
          
                  </Routes>
              </BrowserRouter>
            </div>
          )
        }
        export default App;
