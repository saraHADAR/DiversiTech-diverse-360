import React from 'react';
import ReactDOM from 'react-dom/client';
//  import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { Provider } from 'react-redux';
import store from './app/store';
import './globalComponents/ui/global.css';
import HostagesTickerEmbed from './features/HostagesTickerEmbed';


const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
  
);

root.render(

  <Provider store={store}>
  <React.StrictMode>
    <Provider store={store}>
      <HostagesTickerEmbed/>
      <App />
    </Provider>
  </React.StrictMode>
  </Provider>
);

reportWebVitals();
