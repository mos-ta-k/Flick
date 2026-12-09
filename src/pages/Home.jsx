import { useState } from "react";
import ChatContainer from "../components/ChatContainer";
import RightSidebar from "../components/RightSidebar";
import Sidebar from "../components/Sidebar";

const Home = () => {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div className="h-screen w-full overflow-hidden bg-(--white-bg) p-3 sm:p-5">
      <div
        className={`grid h-full w-full grid-cols-1 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm ${
          selectedUser
            ? "md:grid-cols-[minmax(16rem,1fr)_minmax(0,2fr)_minmax(16rem,1fr)]"
            : "md:grid-cols-[minmax(16rem,1fr)_minmax(0,2fr)]"
        }`}
      >
        <Sidebar
          selectedUser={selectedUser}
          setSelectedUser={setSelectedUser}
        />
        <ChatContainer
          selectedUser={selectedUser}
          setSelectedUser={setSelectedUser}
        />
        {selectedUser && (
          <RightSidebar
            selectedUser={selectedUser}
            setSelectedUser={setSelectedUser}
          />
        )}
      </div>
    </div>
  );
};

export default Home;
