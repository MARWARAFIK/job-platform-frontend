
import EntrepriseNavbar from "../../shared/EntrepriseNavbar";
import SideHeader from "../../shared/SideHeader";
import NotificationsEntreprise from "./NotificationsEntreprise";

export default function Notifications() {
  return (
    <>
      <SideHeader
        title="Notifications"
        navbar={<EntrepriseNavbar />}
      />
      <NotificationsEntreprise />
    </>
  );
}
