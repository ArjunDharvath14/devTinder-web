import { useSelector } from "react-redux";
import EditProfile from "./EditProfile";

const Profile = () => {
  const profile=useSelector(store=>store.user);
  return profile && (
    <div><EditProfile user={profile}/></div>
  )
}

export default Profile;