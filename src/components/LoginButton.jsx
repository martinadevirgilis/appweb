import { useAuth0 } from "@auth0/auth0-react";

const LoginButton = () => {
  const { loginWithRedirect } = useAuth0();
  return (
    <button
      onClick={() => loginWithRedirect()} 
      className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#8b5cf6] to-[#6d28d9] text-white font-semibold rounded-lg hover:from-[#7c3aed] hover:to-[#5b21b6] transition-all shadow-lg hover:shadow-xl hover:scale-105"
    >
      <span>Log In</span>
    </button>
  );
};

export default LoginButton;