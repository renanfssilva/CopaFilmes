import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './containers/App';
import 'bootstrap/dist/css/bootstrap.css';
import repositoryReducer from './store/reducers/repositoryReducer';
import { Provider } from 'react-redux';
import { legacy_createStore as createStore, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk';

const store = createStore(repositoryReducer, applyMiddleware(thunk));

createRoot(document.getElementById('root')).render(<Provider store={store}><App /></Provider>);
