import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import 'bootstrap/dist/css/bootstrap.min.css'; // ✅ Add this for Bootstrap styling

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Logs web vitals to the console
reportWebVitals(console.log);

// OR, if you want to send the vitals data to an analytics endpoint:
// reportWebVitals((metric) => {
//   // Replace with your own analytics endpoint
//   fetch('/analytics', {
//     method: 'POST',
//     body: JSON.stringify(metric),
//     headers: {
//       'Content-Type': 'application/json',
//     },
//   });
// });
