import type { feedbackProvider } from "@/lib/feedback-service";

export type AiProvider = Pick<ReturnType<typeof feedbackProvider>, "name" | "host" | "disclosure">;

const notices = {
  changes: { material: "only this comparison and your first reading", source: "both versions" },
  passage: { material: "the passage and your drafts", source: "the passage" },
  close: { material: "your entries and the source transcript", source: "the original image" },
  refinery: { material: "your entries and any previous draft", source: "your evidence" },
  inquiry: { material: "your text choices, notes, working idea, and conversation so far", source: "your evidence" },
};

export default function AiModelInfo({ provider, tool }: { provider: AiProvider; tool: keyof typeof notices }) {
  const { material, source } = notices[tool];
  return (
    <aside className="ai-notice hint" aria-label="About AI feedback">
      <p>Requesting feedback sends {material} to {provider.name} via {provider.host}.{" "}
        {tool === "close" && "The AI can’t see the image. "}
        Leave out names and private details.{" "}
        {tool === "close" && "Nothing goes to your teacher."}
        {tool !== "changes" && tool !== "close" && "This site doesn’t save your writing or send it to your teacher."}
      </p>
      <p><strong>AI can be wrong.</strong> Check its suggestions against {source}.</p>
    </aside>
  );
}
