import NavigationBar from "../components/NavigationBar";
import ProfileInfo from "../components/ProfileInfo";

export default function ProfilePage() {
  return (
    <>
      <NavigationBar />
      <div className="profile-container">
        <ProfileInfo />
      </div>
    </>
  );
}
