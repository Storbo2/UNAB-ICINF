import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './App';
import Malla from './Malla';
import './style.css';
const isMalla=location.pathname.endsWith('/malla')||location.pathname.endsWith('/malla/');
createRoot(document.getElementById('root')!).render(<React.StrictMode>{isMalla?<Malla/>:<App/>}</React.StrictMode>);
