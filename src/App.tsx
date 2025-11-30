import { useEffect } from "react";
import { useBadApple } from "./hooks/useBadApple";

function App() {
  useEffect(() => {
    const comment = document.documentElement.firstChild;
    if (comment?.nodeType === Node.COMMENT_NODE) comment.remove();
  }, []);

  
  const { restart } = useBadApple({ autoStart: true });

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && (e.key === "r" || e.key === "R")) {
        e.preventDefault();
        restart();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [restart]);

  return (
    <div className="w-screen h-screen overflow-hidden flex flex-col items-center justify-center gap-4">
      <h1 className="text-center text-3xl font-bold text-foreground">Psst. Hey. Check the Dev Tools.</h1>
      <a className="text-center text-sm text-foreground underline" href="https://github.com/0xKrauser/bad-apple-comments">Source code</a>
    </div>
  );
}

export default App;
