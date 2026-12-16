import Link from "next/link";
import GlobalShell from "@/components/global-shell";
import styles from "./inquiry-guide.module.css";

export const metadata = { title: "HLE: how a line of inquiry develops" };

const literarySteps = [
  {
    title: "Start with an observation",
    example: "The chair says that everyone has a voice, but Mira never gets to read her letter.",
    explanation: "This identifies a specific mismatch between what a character says and what happens. It gives the inquiry something concrete to investigate.",
  },
  {
    title: "Trace a pattern",
    example: "Each statement about participation is followed by another moment in which Mira remains unheard.",
    explanation: "The repeated contrast connects the opening, middle, and ending. The focus moves from one incident to the way the scene is organized.",
  },
  {
    title: "Locate the writer’s choices",
    example: "The writer repeats inclusive words such as “every,” “we,” and “everyone,” then places them beside Mira’s unanswered gestures.",
    explanation: "The focus becomes the relationship between dialogue and action. Naming repetition alone would not explain what is distinctive about this scene.",
  },
  {
    title: "Connect the choices to meaning",
    example: "The language makes the meeting sound open, while the chair’s actions control who can actually speak.",
    explanation: "We can now ask how the chair uses words like “everyone” to sound welcoming while keeping Mira silent.",
  },
  {
    title: "Form a working inquiry",
    example: "How does the contrast between inclusive language and unanswered gestures in “The Welcome” shape the portrayal of authority?",
    explanation: "To answer this question, you’ll need to explain what the chair says, what Mira does, and what that contrast suggests about who holds power.",
  },
];

const campaignSteps = [
  {
    title: "Start with an observation",
    example: "The first two posters name a worker. In the third, I can see the whole city but can’t pick out a single person.",
    explanation: "The third poster breaks a pattern. That gives us a reason to read the posters together.",
  },
  {
    title: "Trace a pattern",
    example: "The first two headlines begin with “Your.” The smaller lines name Amal and Luis and tell us how much work each has already done.",
    explanation: "Both posters connect a familiar morning routine with the work that made it possible. Notice whose experience gets the larger type.",
  },
  {
    title: "Connect words and framing",
    example: "When “Your” becomes “Our,” the camera pulls back. The viewer is invited to belong to the city just as the workers disappear from view.",
    explanation: "The change in pronoun and the change in distance work together. Would “Our” suggest the same thing beside a close portrait of Amal?",
  },
  {
    title: "Test an interpretation",
    example: "The last poster could give the workers credit for keeping a whole city running. It could also shift the credit to the city itself.",
    explanation: "Look at who performs the action in the final headline. Then return to the size and placement of the workers’ names in the first two posters.",
  },
  {
    title: "Form a working inquiry",
    example: "How do shifts in address and framing in the city’s Before Dawn campaign shape who gets credit for keeping the city running?",
    explanation: "The question identifies a visual and a verbal choice. The answer will depend on how the posters work together, including the one that breaks the pattern.",
  },
];

function Campaign() {
  return (
    <section className={styles.source} aria-labelledby="campaign-title">
      <span className="mono">ORIGINAL TEACHING EXAMPLE · POSTER SERIES</span>
      <h2 id="campaign-title">Before Dawn</h2>
      <p className={styles.context}>A fictional city communications office produced these three posters for one campaign. Read the headlines and descriptions of the images together.</p>
      <div className={styles.excerpts}>
        <div><h3>1 · Transit</h3><p><strong>Your first train.</strong><br />Amal’s third run.</p><p>A close portrait of Amal in the driver’s cab fills the frame. Her name sits in small type beneath the headline.</p></div>
        <div><h3>2 · Bakery</h3><p><strong>Your first slice.</strong><br />Luis’s fourth batch.</p><p>We see Luis from the waist up between racks of bread. His name appears in the same small type.</p></div>
        <div><h3>3 · Skyline</h3><p><strong>Our city never sleeps.</strong></p><p>A wide view shows lights in apartment windows and a train crossing a bridge. The city’s logo replaces the line naming a worker.</p></div>
      </div>
    </section>
  );
}

export default async function Page({ searchParams }: { searchParams: Promise<{ example?: string }> }) {
  const campaign = (await searchParams).example === "campaign";
  const steps = campaign ? campaignSteps : literarySteps;
  return (
    <GlobalShell>
      <Link className="back" href="/resources">← Skills &amp; Methods</Link>
      <div className="global-page-head">
        <span className="mono">HLE / WORKED EXAMPLE</span>
        <h1>How an inquiry develops</h1>
        <p>Start with a detail that catches your attention. Look for a pattern, then ask how the writer or creator shapes meaning.</p>
      </div>
      <div className={styles.guide}>
        <nav className={styles.choices} aria-label="HL essay worked examples">
          <Link href="/resources/hle-inquiries" aria-current={!campaign ? "page" : undefined}>Literary work · The Welcome</Link>
          <Link href="/resources/hle-inquiries?example=campaign" aria-current={campaign ? "page" : undefined}>Non-literary body of work · Before Dawn</Link>
        </nav>
        {campaign ? <Campaign /> : <section className={styles.source} aria-labelledby="scene-title">
          <span className="mono">ORIGINAL TEACHING EXAMPLE</span>
          <h2 id="scene-title">“The Welcome”</h2>
          <p className={styles.context}>At a neighborhood meeting, Mira waits to read a letter to the committee.</p>
          <div className={styles.excerpts}>
            <div><h3>Opening</h3><p>“Every family has a voice here,” the chair said. At the back of the room, Mira held a folded letter.</p></div>
            <div><h3>Middle</h3><p>“We have heard everyone.” Mira raised her hand. The chair turned to the next item on the agenda.</p></div>
            <div><h3>Ending</h3><p>“Thank you for speaking so openly.” Chairs scraped. Mira smoothed the creases in her letter, then folded it again.</p></div>
          </div>
        </section>}
        <section className={styles.development} aria-labelledby="development-title">
          <h2 id="development-title">From observation to working inquiry</h2>
          <ol className={styles.flow}>
            {steps.map((step, index) => (
              <li className={styles.step} key={step.title}>
                <div className={styles.stepHeading}>
                  <span className={styles.number} aria-hidden="true">{index + 1}</span>
                  <h3>{step.title}</h3>
                </div>
                <div className={styles.stepBody}>
                  <p className={styles.example}>{step.example}</p>
                  <div className={styles.explanation}><h4>How the thinking develops</h4><p>{step.explanation}</p></div>
                </div>
                {index < steps.length - 1 && <span className={styles.arrow} aria-hidden="true">↓</span>}
              </li>
            ))}
          </ol>
        </section>
        <section className={styles.revisit} aria-labelledby="revisit-title">
          <h2 id="revisit-title">Which detail might change your answer?</h2>
          {campaign ? <>
            <p>In the second poster, the racks of bread compete with Luis for space. In the first, Amal fills the frame. Is the shift in attention gradual? Look again at the relative size of each name, face, and headline.</p>
            <p className={styles.return}>Try replacing the final headline with “Their work keeps our city running.” What does the original leave for viewers to infer?</p>
          </> : <>
            <p>Mira’s raised hand complicates a reading of her silence as simple acceptance. She tries to participate, but the chair moves on. The scene shows what happens when someone tries to speak and is ignored.</p>
            <p className={styles.return}>Read the ending again. What does Mira do with the letter? How does that gesture change the way you hear the chair’s thanks?</p>
          </>}
        </section>
        <section className={styles.takeaway} aria-labelledby="takeaway-title">
          <h2 id="takeaway-title">Try it with your own material</h2>
          <p>{campaign
            ? "For Language & Literature, choose a body of work studied in class. Find a recurring choice across the series or across different parts of an extended text. Where does the pattern change? Draft a question that gives you room to explain why."
            : "Choose a literary work studied in class. Find a detail in another part of the work that changes your first impression. What question would let you explore both moments?"}</p>
          <p>These short classroom examples show how to develop a question. Your essay needs evidence from across your own selection.</p>
        </section>
      </div>
    </GlobalShell>
  );
}
