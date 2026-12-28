import type { Metadata } from "next";
import { LeadEngineLanding } from "@/components/lead-engine/landing";

const title = "Lead Engine: atendimento com IA para Home Services em Orlando";
const description =
  "Responde o seu cliente em inglês, português ou espanhol e marca a visita na sua agenda. Para brasileiros com empresa de piso, pintura, armários ou revestimento.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "https://deepflowrun.com", locale: "pt_BR", type: "website", siteName: "DeepFlowRun" },
};

export default function Home() {
  return <LeadEngineLanding />;
}
