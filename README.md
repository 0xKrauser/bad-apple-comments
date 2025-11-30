# useBadApple

A React hook that plays [Bad Apple!!](https://www.nicovideo.jp/watch/sm8628149) in your browser's HTML comments. Open DevTools and watch Bad Apple!! unfold in all its ASCII glory.

**Preview:** https://youtu.be/g-MM1yl0s4Y
**Demo:** https://bad-apple-comments.vercel.app

## Usage

```tsx
import { useBadApple } from "./hooks/useBadApple";

function App() {
  const { isPlaying, isLoaded, pause, resume } = useBadApple();

  return (
    <div>
      <p>{isLoaded ? (isPlaying ? "Playing..." : "Paused") : "Loading..."}</p>
      <button onClick={isPlaying ? pause : resume}>
        {isPlaying ? "Pause" : "Play"}
      </button>
    </div>
  );
}
```

## Options

```ts
useBadApple({
  fps: 24,           // Frame rate (default: 24)
  autoStart: true,   // Start playing on mount (default: true)
  loadFrames: fn,    // Custom frame loader (optional)
});
```

### Custom frame loader

You can actually play any ASCII animation by providing a custom `loadFrames` function. It should return a promise that resolves to an array of strings, where each string is a frame (lines separated by `\r\n`).

## Browser Notes

Chrome renders newlines inside HTML comments, so frames display as a single comment block. Other browsers get one comment per line.

## TODO

- [ ] Put it in a package maybe? Not high priority right now

## License

Copyleft, go crazy and hide Touhou easter eggs across the web.
Just talking about the code that involves me of course, I don't have the slightest idea of who owns the rights for Bad Apple or any other dependencies. See [LICENSE](./LICENSE).
