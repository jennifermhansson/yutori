import { useAuth0 } from "@auth0/auth0-react";

const LogoutButton = () => {
    const { logout } = useAuth0();
  return (
    <button
      onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
      className="cursor-pointer bg-primary m-5 p-5 rounded-2xl text-inverted"
      data-cy="logout-button"
    >
      Logout
    </button>
  )
}

export default LogoutButton
