import Exhibit from "../components/Exhibit";
import PlanDemo from "../demos/PlanDemo";
import SignatureDemo from "../demos/SignatureDemo";
import SosDemo from "../demos/SosDemo";
import NetworkDemo from "../demos/NetworkDemo";
import SilenceDemo from "../demos/SilenceDemo";

export default function Exhibits() {
  return (
    <div id="work" className="exhibits">
      <Exhibit id="groundzero" note="Browser demo with sample ratings for nine Mangaluru places. It shows the idea of matching a day to the traveller, not the app's own engine."><PlanDemo /></Exhibit>
      <Exhibit id="docuproof" note="Browser demo. The measurements come from your own stroke. They are not DocuProof's models."><SignatureDemo /></Exhibit>
      <Exhibit id="silentsos" note="Browser walk-through of the alert flow with example contacts. It is not the app."><SosDemo /></Exhibit>
      <Exhibit id="hospital" note="Browser model written for this page: devices, a switch with a small queue, and a server. It is not the project's simulator, but the loss and delay shown are computed from it."><NetworkDemo /></Exhibit>
      <Exhibit id="sampark" note="Concept demo. SAMPARK AI is a business plan, so there is no product. Thresholds and names are examples."><SilenceDemo /></Exhibit>
    </div>
  );
}
