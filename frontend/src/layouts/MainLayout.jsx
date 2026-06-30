import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../styles/layout.css";

export default function MainLayout({ children }) {

    return (

        <div className="layout">

            <Sidebar />

            <div className="content">

                <Navbar />

                <main>

                    {children}

                </main>

            </div>

        </div>

    );

}