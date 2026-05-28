import { useCounterContext } from "../context/CounterContext";

export function useCounter() {
  return useCounterContext();
}