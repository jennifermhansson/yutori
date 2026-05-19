import LogoutButton from "../components/LogoutButton";
import DarkMode from "../components/ui/DarkMode";

const Profile = () => {
  return (
    <div>
      
      <div className="bg-base w-full h-40 p-10"></div>
      <div className="m-35 w-full">
        <DarkMode />
        <LogoutButton />
      </div>
    </div>
  );
};

export default Profile;
