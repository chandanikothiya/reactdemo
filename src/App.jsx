import React from 'react';
import Country from './container/country/Country';
import CountryFunc from './container/country/countryfun/CountryFunc';
import Course from './container/course/Course';
import Course_fun from './container/course/Course_fun';
import Counter from './container/counter/Counter';
import Counter_func from './container/counter/Counter_func';
import Passwordfunc from './container/password/Passwordfunc';
import Password from './container/password/Password';

function App(props) {
  return (
    <div>
      <h1>Hello</h1>
      {/* <Country/> */}
      {/* <CountryFunc/> */}
      {/* <Course/> */}
      {/* <Course_fun/> */}
      {/* <Counter/> */}
      {/* <Counter_func/> */}
      {/* <Passwordfunc/> */}
      <Password/>
      <Passwordfunc/>
    </div>
  );
}

export default App;
// rsf
