"use client";

import { useRef, useState } from "react";

export function PromptCopy({ prompt }: { prompt: string }) {
  const field = useRef<HTMLTextAreaElement>(null);
  const [status, setStatus] = useState("");

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt);
      setStatus("Prompt copied.");
    } catch {
      field.current?.focus();
      field.current?.select();
      setStatus("Select and copy the prompt manually.");
    }
  }

  return (
    <div>
      <p><label htmlFor="one-decision-prompt"><strong>Prompt to copy</strong></label></p>
      <textarea id="one-decision-prompt" ref={field} value={prompt} readOnly rows={12} style={{ width: "100%", font: "inherit", padding: "0.75rem" }} />
      <div className="content-actions">
        <button className="primary-link" onClick={copyPrompt} type="button">Copy prompt</button>
        <a className="secondary-link" href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">Open ChatGPT (new tab)</a>
      </div>
      <p role="status" aria-live="polite">{status}</p>
    </div>
  );
}
