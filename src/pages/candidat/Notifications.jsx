import CandidatNavbar from "../../shared/CandidatNavbar";
import SideHeader from "../../shared/SideHeader";
import NotificationsCandidat from "./NotificationsCandidat";

export default function Notifications() {
  return (
    <>
      <SideHeader
        title="Notifications"
        navbar={<CandidatNavbar />}
      />
      <NotificationsCandidat />
    </>
  );
}
