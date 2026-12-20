import React from 'react'

import Card from './components/card';
const App = () => {
  const arr=[{name:"gunjan",size:"bd",city:"lucknow"},{name:"hell",size:"m0",city:"luc"}]
  return (
    <div className='parent'>
    {arr.map(function(elem) {
      return <Card name={elem.name} size={elem.size} city={elem.city}/>;
    })};
    </div>
  )
}
cd
export default App