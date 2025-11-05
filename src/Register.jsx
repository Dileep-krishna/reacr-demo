import React from 'react';

function RegistrationForm() {
  return (
    <div>
    <div style={{ textAlign: 'center', marginTop: '100px' }}>
      <h1 style={{ color: 'red' }}>Registration Form</h1>

      <div style={{ marginTop: '20px' }}>
        <label>
          username
          <input type="text" placeholder="Enter your username" style={{ marginLeft: '10px', padding: '5px' }}/>
        </label>
      </div>
      <div style={{ marginTop: '10px' }}>
        <label>
          Password:
          <input type="password" placeholder="Enter your password" style={{ marginLeft: '10px', padding: '5px' }}
          />
        </label>
      </div>

      <div style={{ marginTop: '20px' }}><button style={{ padding: '5px 20px', backgroundColor: 'red', color: 'white', border: 'none' }}>  Sign up</button>
      </div>
    </div>
    </div>
  );
}

export default RegistrationForm;
