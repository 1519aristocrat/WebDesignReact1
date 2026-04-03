import React from 'react';
import { BrowserRouter as Router, Route, Routes, useParams} from 'react-router-dom';
import NavMenu from './NavMenu'
import SCPinfo from './SCPinfo';

function SCPDetailWrapper() {

  const {item} = useParams();
  return <SCPinfo item={item} />;

}


function App() {
  return(
  <Router>

    <div>
      <NavMenu/>

      <Routes>
        <Route path="/scpj/:item" element = {<SCPDetailWrapper/>}/>
      </Routes>
    </div>

  </Router>)
}

export default App;
