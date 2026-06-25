import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../styles/layout.css";

export default function MainLayout({ children }) {
  return (
    <div className="app-layout">
      <Sidebar />

      <div className="content-wrapper">
        <Navbar />

        <main className="main-content">
          {children}
        </main>
      </div>
    </div>
  );
}