import Header from "./layout/Header";
import AudioLoader from "./components/AudioLoader";

export default function App() {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background:
          "linear-gradient(to bottom right, #f5f9ff, #eef5ff, white)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Header />

      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <AudioLoader />
      </div>
    </div>
  );
}
