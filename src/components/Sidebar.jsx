import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { userDummyData } from "../assets/assets";
import chatLogo from "../assets/chat.png";

const Sidebar = ({ selectedUser, setSelectedUser }) => {
  const navigate = useNavigate();

  return (
    <div
      className={`flex h-full min-h-0 flex-col overflow-hidden border-r border-gray-200 bg-(--white-bg) p-5 text-(--dark-bg) ${selectedUser ? "max-md:hidden" : ""}`}
    >
      <div className="shrink-0">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <img
              src={chatLogo}
              alt="Flick chat logo"
              className="h-8 w-8 cursor-pointer object-contain sm:h-10 sm:w-10 lg:h-12 lg:w-12"
              onClick={() => navigate("/")}
            />
            <h2 className="ml-1 text-lg sm:text-xl lg:text-2xl">Flick</h2>
          </div>
          <div className="group relative py-2">
            <button
              type="button"
              aria-label="Open menu"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md hover:bg-gray-100 sm:h-8 sm:w-8"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6"
              >
                <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div className="absolute top-full right-0 z-20 hidden w-32 rounded-md border border-gray-200 bg-(--white-bg) p-5 text-(--dark-bg) group-hover:block group-focus-within:block">
              <p
                onClick={() => navigate("/profile")}
                className="cursor-pointer text-sm"
              >
                Edit profile
              </p>
              <hr className="my-2 border-t border-gray-500" />
              <p className="cursor-pointer text-sm">Logout</p>
            </div>
          </div>
        </div>
        <div className="relative my-4 w-full">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400 sm:h-4 sm:w-4 lg:h-5 lg:w-5"
          />
          <input
            className="w-full rounded-full border border-gray-300 bg-(--white-bg) py-2.5 pl-11 pr-5 text-sm text-(--dark-bg) outline-none focus:border-(--main-color) sm:text-base"
            type="text"
            placeholder="Search here"
          />
        </div>
      </div>

      <div className="user-list-scroll mt-3 flex min-h-0 w-full min-w-0 flex-1 flex-col gap-2 overflow-y-auto pr-1">
        {userDummyData.map(
          ({ _id, profilePic, fullName, bio, isOnline, unreadCount }) => {
            const hasUnreadMessages = unreadCount > 0;
            const isSelected = selectedUser?._id === _id;

            return (
              <button
                type="button"
                key={_id}
                aria-pressed={isSelected}
                onClick={() =>
                  setSelectedUser({
                    _id,
                    profilePic,
                    fullName,
                    bio,
                    isOnline,
                    unreadCount,
                  })
                }
                className={`flex w-full min-w-0 cursor-pointer items-center gap-2 rounded-lg p-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--main-color) sm:gap-3 ${
                  isSelected ? "bg-blue-100" : "bg-transparent"
                }`}
              >
                <div className="relative shrink-0">
                  <img
                    src={profilePic}
                    alt={fullName}
                    className="h-8 w-8 rounded-full object-cover sm:h-10 sm:w-10 lg:h-12 lg:w-12"
                  />
                  <span
                    aria-label={isOnline ? "Online" : "Offline"}
                    role="img"
                    title={isOnline ? "Online" : "Offline"}
                    className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white sm:h-3 sm:w-3 ${
                      isOnline ? "bg-green-500" : "bg-gray-300"
                    }`}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p
                    className={`truncate text-xs sm:text-sm lg:text-base ${
                      hasUnreadMessages ? "font-bold" : "font-medium"
                    }`}
                  >
                    {fullName}
                  </p>
                  <p className="truncate text-xs text-gray-500">{bio}</p>
                </div>
                {hasUnreadMessages && (
                  <span
                    aria-label={`${unreadCount} unread messages`}
                    className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-(--main-color) px-1.5 text-xs font-semibold text-white sm:h-6 sm:min-w-6"
                  >
                    {unreadCount}
                  </span>
                )}
              </button>
            );
          },
        )}
      </div>
    </div>
  );
};

export default Sidebar;
