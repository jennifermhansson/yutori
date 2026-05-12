import LogoutButton from "../components/LogoutButton";
import { Navbar } from "../components/Navbar";

const Profile = () => {
  return (
    <div>
      <h1 className="m-3 p-3">BR-logo</h1>
      <div className="bg-base w-full h-40 p-10"></div>
      <div className="m-35 w-full">
        <LogoutButton />
      </div>
      <Navbar />
    </div>
  );
};

export default Profile;
