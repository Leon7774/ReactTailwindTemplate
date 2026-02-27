import "./App.css";
import CounterCard from "./components/CounterCard";
import Exercise from "./components/Exercise";

export default function App() {
  return (
    <div className="font-sans p-5 flex flex-col items-center min-h-screen text-gray-800">
      <h1 className="text-3xl font-bold mb-4">React First Steps</h1>
      <p className="mb-8 text-lg">
        React is a popular JavaScript library for building user interfaces using
        "Components".
      </p>

      <CounterCard />

      <Exercise />
    </div>
  );
}
