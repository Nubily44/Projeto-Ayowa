
import Sidebar from "../components/Sidebar/Sidebar";
import Chat from "../components/Chat/Chat";
import "./MainLayout.css";

function MainLayout() {
  return (
    <div className="main-layout">
      <Sidebar />
      <Chat />
    </div>
  );
}

export default MainLayout;
