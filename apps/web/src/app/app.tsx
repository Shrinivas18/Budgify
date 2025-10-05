// Uncomment this line to use CSS modules
import Navbar from "../components/Navbar";
import "../styles.css";
import NxWelcome from './nx-welcome';

import { Route, Routes } from 'react-router-dom';
import path from 'path';

export function App() {
  return (
    <div className="bg-black">
      <Navbar />
      
    <div className="flex h-screen items-center justify-center bg-gray-900 text-white">
      <h1 className="text-4xl font-bold">🚀 Tailwind is working in Nx!</h1>
    </div>
    </div>
         
    );
}

export default App;
