"use client";

import { useState } from "react";

const CALL = "https://topmate.io/the2freelancers/1697039";

const questions = [
  {
    ask: "Can a stranger tell who you help from your LinkedIn headline?",
    leak: "Your profile",
    fix: "Visitors can’t tell if you’re for them, so they leave. We’d start with your headline and about section.",
  },
  {
    ask: "Did you post something useful in the last seven days?",
    leak: "Your content",
    fix: "People who look you up find nothing recent to trust. Three good posts a week fixes that.",
  },
  {
    ask: "Do you message new people who fit your ideal client every week?",
    leak: "Your outreach",
    fix: "You’re waiting to be discovered. We’d build a list of the right people and start talking to them.",
  },
  {
    ask: "Do you follow up when someone goes quiet?",
    leak: "Your follow-up",
    fix: "Warm leads are going cold in your inbox. A simple follow-up routine brings some of them back.",
  },
];

export function LeadCheck() {
  const [answers, setAnswers] = useState<boolean[]>([]);
  const step = answers.length;
  const done = step === questions.length;
  const leaks = questions.filter((_, i) => answers[i] === false);

  return (
    <div className="check-card" aria-live="polite">
      {!done ? (
        <>
          <div className="check-top">
            <span>Question {step + 1} of {questions.length}</span>
            {step > 0 && <button type="button" onClick={() => setAnswers(answers.slice(0, -1))}>Back</button>}
          </div>
          <div className="check-bar"><i style={{ width: `${((step + 1) / questions.length) * 100}%` }} /></div>
          <h3>{questions[step].ask}</h3>
          <div className="check-answers">
            <button type="button" onClick={() => setAnswers([...answers, true])}>Yes</button>
            <button type="button" onClick={() => setAnswers([...answers, false])}>No, not really</button>
          </div>
        </>
      ) : (
        <>
          <h3>
            {leaks.length === 0
              ? "Your basics are in place."
              : `You’re losing leads in ${leaks.length === 1 ? "one place" : `${["", "", "two", "three", "four"][leaks.length]} places`}.`}
          </h3>
          {leaks.length === 0 ? (
            <p>If leads are still slow, the problem is probably positioning. That&rsquo;s what our questionnaire is for.</p>
          ) : (
            <dl>{leaks.map((l) => <div key={l.leak}><dt>{l.leak}</dt><dd>{l.fix}</dd></div>)}</dl>
          )}
          <div className="check-end">
            <a className="btn" href={CALL} target="_blank" rel="noreferrer">Fix this on a free call</a>
            <button type="button" className="again" onClick={() => setAnswers([])}>Start again</button>
          </div>
        </>
      )}
    </div>
  );
}
