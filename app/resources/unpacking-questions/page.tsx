import Image from "next/image";
import Link from "next/link";
import GlobalShell from "@/components/global-shell";
import PromptWorkshop from "@/components/prompt-workshop";
import SiteFeedback from "@/components/site-feedback";

export const metadata = { title: "Unpacking Paper 1 & Paper 2 questions" };

const beckyAd = "https://www.cdc.gov/tobacco/campaign/tips/resources/ads/pdf-print-ads/beckys-tip-print-ad-7x10.pdf";

export default function Page() {
  return (
    <GlobalShell>
      <Link className="back" href="/resources">← Skills &amp; Methods</Link>
      <div className="global-page-head">
        <span className="mono">PAPER 1 / PAPER 2</span>
        <h1>Unpack the question</h1>
        <p>Identify what the question asks you to explain. Keep it in view as you choose evidence.</p>
      </div>
      <div className="prose guide-copy">
        <h2>Four things to mark</h2>
        <ol>
          <li><strong>Find the task verb.</strong> Does the question ask you to explain, explore, compare, discuss, or evaluate?</li>
          <li><strong>Identify the focus.</strong> Look for a choice, relationship, idea, effect, or change. What does it mean in this text?</li>
          <li><strong>Check the limits.</strong> You might need to compare two works or focus on one part of each, such as the ending.</li>
          <li><strong>Connect choices to meaning.</strong> Even when a question asks about an idea, explain how the writing develops it.</li>
        </ol>
      </div>

      <section id="paper-1" className="lens-section">
        <h2 className="resource-section-title">Paper 1 · Analyze an advertisement</h2>
        <div className="lens-body">
          <p>Use this original practice question to decide which details of the CDC advertisement to examine together.</p>
          <blockquote>How do language and image work together to persuade the audience to quit smoking?</blockquote>
          <div className="reference-grid">
            <figure className="p1-ad" style={{ width: "min(100%, 18rem)", justifySelf: "center" }}>
              <a href={beckyAd} target="_blank" rel="noopener noreferrer">
                <Image src="/examples/cdc-becky.jpg" width={1120} height={1600} sizes="288px" style={{ maxHeight: "none" }}
                  alt="CDC ad showing Becky beside oxygen equipment. The headline about being attached to cigarettes appears above a close-up of her tubing and a quitline number." />
              </a>
              <figcaption><a href={beckyAd} target="_blank" rel="noopener noreferrer">View Becky’s ad (PDF) ↗</a> · CDC, Tips From Former Smokers</figcaption>
            </figure>
            <div>
              <h3>Task</h3>
              <p>Explain <em>how</em> the ad tries to persuade people to quit. What might a smoker reconsider after seeing it?</p>
              <h3>Focus</h3>
              <p>“Work together” asks you to connect the words and the image. What does “attached” mean in the headline? What does the oxygen tubing add to that meaning?</p>
              <h3>Evidence</h3>
              <p>Read the offer of help at the bottom. How does it change what the audience can do about the warning? Explain what the ad invites viewers to do without assuming everyone will respond the same way.</p>
            </div>
          </div>
          <p><strong>Try a literary question.</strong> “How does the speaker’s changing view of the woods create tension?” Trace the change, identify the words that signal it, and explain what pulls the speaker in two directions.</p>
          <p><Link href="/resources/paper-1-introductions?example=language-literature#worked-examples">See how to turn the ad analysis into a thesis →</Link></p>
        </div>
      </section>

      <section id="paper-2" className="lens-section">
        <h2 className="resource-section-title">Paper 2 · Build a comparative argument</h2>
        <div className="lens-body">
          <p>Choose two literary works that give you enough evidence to answer every part of the question.</p>
          <blockquote>How, and to what effect, do two works you have studied present a tension between belonging and independence?</blockquote>
          <p className="hint">Original practice question, separate from the past exam question bank.</p>
          <ol>
            <li><strong>“How”</strong> asks you to examine the choices that create the tension, such as voice, characterization, setting, or structure.</li>
            <li><strong>“To what effect”</strong> asks what each work helps us understand about that tension.</li>
            <li><strong>“Belonging and independence”</strong> asks you to consider the relationship between these ideas. An essay about loneliness alone may miss the question.</li>
            <li><strong>“Two works”</strong> means you need evidence from both. What does comparing them reveal that you might miss by reading each on its own?</li>
          </ol>
          <p><strong>Plan one comparison.</strong> Identify a pressure that makes belonging attractive or costly. Choose a moment from each work and explain how each writer presents that pressure. How does the second work change or complicate your reading of the first?</p>
          <p><strong>Check your plan.</strong> If you can replace the main terms of the question without changing your plan, you may be attaching a prepared essay to a new question.</p>
        </div>
      </section>
      <PromptWorkshop />
      <p><a href="https://ibenglishguys.com/paper-two/">IB English Guys · Paper 2 guidance ↗</a></p>
      <SiteFeedback target="questions-guide" />
    </GlobalShell>
  );
}
