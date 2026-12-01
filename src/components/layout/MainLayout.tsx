import { Outlet } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Navbar from './Navbar';
import Footer from './Footer'; // <-- Naya Footer Import kiya

export default function MainLayout() {
  return (
    <>
      <Helmet>
        <title>H3 Technologies | Web & Software Development</title>
      </Helmet>
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer /> {/* <-- Yahan use kiya */}
      </div>
    </>
  );
}