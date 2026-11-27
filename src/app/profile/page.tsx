import PortalWorkspace from "@/components/PortalWorkspace";

export type { PiqAssessment, PiqFormData } from "@/types/piq";

export default function ProfilePage() {
  return <PortalWorkspace initialTab="profile" />;
}
