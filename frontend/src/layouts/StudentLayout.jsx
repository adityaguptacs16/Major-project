import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

export default function StudentLayout() {
  return (<><Navbar /><main className="wrap"><Outlet /></main><Footer /></>);
}
