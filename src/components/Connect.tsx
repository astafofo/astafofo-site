"use client";
import { useState } from "react";
import { links } from "../config/site";
import { ArrowUpRight } from "lucide-react";
const form = process.env.NEXT_PUBLIC_FORMSPREE_ID;
export function Contact() {
  const [draft, setDraft] = useState("");
  const [feedback, show] = useState("");
  return (
    <form
      className="compose"
      action={form ? "https://formspree.io/f/" + form : undefined}
      method="post"
      onChange={() => {
        show("");
        setDraft("");
      }}
      onSubmit={(e) => {
        if (form) return;
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const body =
          data.get("message") +
          "\n\n" +
          data.get("name") +
          " · " +
          data.get("email");
        setDraft(body);
        window.location.href =
          "mailto:" +
          links.Email +
          "?subject=" +
          encodeURIComponent("Portfolio enquiry from " + data.get("name")) +
          "&body=" +
          encodeURIComponent(body);
      }}
    >
      <label>
        Name
        <input
          autoComplete="name"
          name="name"
          required
          maxLength={70}
          pattern=".*\S.*"
        />
      </label>
      <label>
        Reply email
        <input
          autoComplete="email"
          name="email"
          type="email"
          required
          maxLength={150}
        />
      </label>
      <label className="wide">
        Message
        <textarea name="message" rows={4} required maxLength={800} />
      </label>
      <div className="wide">
        <button className="btn light" type="submit">
          {form ? "Send message" : "Open email draft"}{" "}
          <ArrowUpRight size={17} />
        </button>
        {!form && <p className="hint">Review and send in your email app.</p>}
        {draft && (
          <div role="status">
            No email app?{" "}
            <button
              type="button"
              className="underline"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(draft);
                  show("Copied.");
                } catch {
                  show("Select and copy the text below.");
                }
              }}
            >
              Copy your message
            </button>{" "}
            and email {links.Email}. {feedback}
            {feedback.startsWith("Select") && (
              <textarea readOnly value={draft} />
            )}
          </div>
        )}
      </div>
    </form>
  );
}
export function Activity({
  stats,
}: {
  stats: { repos: number; followers: number } | null;
}) {
  const [failed, fail] = useState(false);
  return (
    <div className="activity">
      <a href={links.GitHub}>
        <span className="micro">GitHub ↗</span>
        {stats ? (
          <div className="counts">
            <div>
              <strong>{stats.repos}</strong>Public repositories
            </div>
            <div>
              <strong>{stats.followers}</strong>Followers
            </div>
          </div>
        ) : (
          <h3>Explore all repositories ↗</h3>
        )}
      </a>
      <a href={links.LeetCode}>
        <span className="micro">LeetCode ↗</span>
        {failed ? (
          <h3>View coding activity ↗</h3>
        ) : (
          <img
            width="500"
            height="200"
            loading="lazy"
            alt="Astafofo’s LeetCode problem-solving statistics"
            onError={() => fail(true)}
            src="https://leetcard.jacoblin.cool/astafofo?theme=dark"
          />
        )}
      </a>
    </div>
  );
}
