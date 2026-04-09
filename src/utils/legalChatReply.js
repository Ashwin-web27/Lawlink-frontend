/**
 * Build markdown for legal chat from Node orchestrator response.
 * answer_source: "dataset" | "gemini"
 * used_dataset_context: true when Gemini was given non-empty RAG text.
 */
export function buildLegalChatMarkdown(data) {
  const raw = (data.answer && String(data.answer).trim()) || "";
  const base =
    raw ||
    "We couldn't generate a response. Please try again or rephrase your question.";

  let md = "";

  if (data.answer_source === "dataset") {
    md = "## 📚 Legal Database Response\n\n";
    md += "**Source:** 📚 Dataset\n\n";
    md += base;

    if (data.sources && Array.isArray(data.sources) && data.sources.length > 0) {
      md += "\n\n**📖 Sources from legal documents:**\n";
      data.sources.slice(0, 3).forEach((source, idx) => {
        md += `${idx + 1}. ${source.section ?? "N/A"} — ${source.title ?? "N/A"} (${source.year ?? "N/A"})\n`;
      });
    }
  } else if (data.answer_source === "gemini") {
    md = "## 🤖 AI Legal Assistant (with suggestions)\n\n";
    md += "**Source:** 🤖 AI\n\n";

    if (data.used_dataset_context) {
      md += "*Based on legal documents + AI suggestions*\n\n";
    }

    md += base;

    if (!data.used_dataset_context) {
      md +=
        "\n\n---\n\n*No exact match found in legal database. Showing AI-generated answer.*";
    }
  } else {
    md = base;
  }

  if (data.disclaimer) {
    md += `\n\n---\n\n_${data.disclaimer}_`;
  }

  return md;
}
