import LogoutButton from "../components/LogoutButton";
import DarkMode from "../components/ui/DarkMode";
import { useAuthenticatedUser } from "../hooks/useAuthenticatedUser";

export const Profile = () => {
  const { user } = useAuthenticatedUser();
  return (
    <div>
      <div>
        <DarkMode />
        <LogoutButton />
      </div>

      <h2 className="font-semibold text-primary">Account details</h2>
      <div className="rounded-3xl border-line p-6 shadow-(--shadow-soft)">
        <div>Nickname: {user?.nickname}</div>
        <div>Email: {user?.email}</div>
      </div>
    </div>
  );
};

export default Profile;
