import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Country from './container/country/Country';
import CountryFunc from './container/country/countryfun/CountryFunc';
import Course from './container/course/Course';
import Course_fun from './container/course/Course_fun';
import Counter from './container/counter/Counter';
import Counter_func from './container/counter/Counter_func';
import Passwordfunc from './container/password/Passwordfunc';
import Password from './container/password/Password';
import Timer from './container/timer/Timer';
import Timerfunc from './container/timer/Timerfunc';
import Product from './container/product/Product';
import Productfunc from './container/product/Productfunc';
// import Formdata from './container/06_12_exam1/Formdata';
import StudForm from './container/form/StudForm';
import Counter2 from './container/Counter2/Counter2';
import { Provider } from 'react-redux';
import { storeConfig } from './redux/store';

function App(props) {

  const store = storeConfig();

  return (
    <Provider store={store}>
      {/* <h1>Hello</h1> */}
      {/* <Country/> */}
      {/* <CountryFunc/> */}
      {/* <Course/> */}
      {/* <Course_fun/> */}
      {/* <Counter/> */}
      {/* <Counter_func/> */}
      {/* <Passwordfunc/> */}
      {/* <Password/> */}
      {/* <Passwordfunc/> */}
      {/* <Timer/> */}
      {/* <Timerfunc/> */}
      {/* <Product/> */}
      {/* <Productfunc/> */}
      {/* <Formdata/> */}
      {/* <StudForm/> */}
      <Counter2/>
    </Provider>
  );
}

export default App;
// rsf
