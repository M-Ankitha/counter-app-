import Counter from "./components/Counter";
import { CounterProvider } from "./context/CounterContext";

function App() {
  return (
    <CounterProvider>
      <main style={styles.main}>
        <Counter />
      </main>
    </CounterProvider>
  );
}

export default App;

const styles: Record<string, React.CSSProperties> = {
  main: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "radial-gradient(circle at top, #1b1f27, #0f1115)",
    padding: "18px",
  },
};