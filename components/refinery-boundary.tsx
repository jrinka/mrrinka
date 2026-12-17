import { ibAiPolicy } from "@/lib/refineries";

export default function RefineryBoundary() {
  return <details className="inquiry-explainer">
    <summary>Using AI for assessed work</summary>
    <p>Follow your teacher’s and school’s rules. Choose your own evidence, develop your argument, and write in your own words. Acknowledge any AI material you use. Only your teacher or examiner can award a mark.</p>
    <a href={ibAiPolicy}>IB academic integrity policy and AI guidance ↗</a>
  </details>;
}
