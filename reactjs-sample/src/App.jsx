import { useState } from 'react';
import Calculator from './components/Calculator';
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import './App.css';

function App() {
  const [showCalculator, setShowCalculator] = useState(false);
  const [showList, setShowList] = useState(false);

  return (
    <div className="app">
      <h2>ReactJS Practice (Implemented with ReactJS)</h2>
      <p style={{ fontSize: '12px', color: '#666' }}>
        Recreated from kei0000/AngularJS_sample
      </p>

      <div className="section-toggle">
        <span style={{ fontSize: '20px' }}>Calculation / Currency expression</span>
        <a href="#" onClick={(e) => { e.preventDefault(); setShowCalculator(!showCalculator); }}>
          {showCalculator ? 'hide' : 'show'}
        </a>
      </div>
      {showCalculator && <Calculator />}
      <hr />

      <div className="section-toggle">
        <span style={{ fontSize: '20px' }}>List / Realtime Filtering</span>
        <a href="#" onClick={(e) => { e.preventDefault(); setShowList(!showList); }}>
          {showList ? 'hide' : 'show'}
        </a>
      </div>
      {showList && <UserList />}
      <hr />

      <UserForm />
    </div>
  );
}

export default App;
