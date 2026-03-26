import { useEffect } from "react";
import { createFeedbackLoop } from "open-feedback-loop";

export default function App() {
  useEffect(() => {
    const controller = createFeedbackLoop({
      projectId: "react-demo",
      initialMode: "on",
      storageEndpoint: "http://localhost:8787/api/feedback",
      introCaption:
        "We created a unique feedback mechanism where users can quickly share feedback while navigating your product.",
    });

    controller.start();
    return () => controller.destroy();
  }, []);

  return (
    <main style={{ padding: 24 }}>
      <h1>React Example</h1>
      <button>Publish</button>
      <button style={{ marginLeft: 12 }}>Run Experiment</button>
    </main>
  );
}
