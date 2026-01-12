import Router from "preact-router";
import EvidenceList from "./pages/EvidenceList";
import EvidenceDetail from "./pages/EvidenceDetail";
import BuyerRequests from "./pages/BuyerRequests";

export function App() {
  return (
    <div class="min-h-screen bg-gray-50 p-6">
      <Router>
        <EvidenceList path="/" />
        <EvidenceDetail path="/evidence/:id" />
        <BuyerRequests path="/requests" />
      </Router>
    </div>
  );
}
