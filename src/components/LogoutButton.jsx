import { useAuth0 } from "@auth0/auth0-react";

const LogoutButton = () => {
  const { logout } = useAuth0();
  return (
    <button
      onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
      className="flex items-center gap-2 px-5 py-2.5 bg-gray-700 text-white font-semibold rounded-lg hover:bg-red-600 shadow-lg hover:shadow-xl hover:scale-105"
    >
      <span>Log Out</span>
    </button>
  );
};

export default LogoutButton;