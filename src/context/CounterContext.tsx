import {
  createContext,
  useContext,
  useMemo,
  useState,
  ReactNode,
} from "react";

type CounterContextType = {
  count: number;
  increment: () => void;
};

const CounterContext = createContext<CounterContextType | undefined>(undefined);

export function CounterProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount((prev) => prev + 1);
  };

  const value = useMemo( () => ({count,  increment, }), 
      [count]
  );

  return (
    <CounterContext.Provider value={value}>
      {children}
    </CounterContext.Provider>
  );
}

export function useCounterContext() {
  const context = useContext(CounterContext);

  if (!context) {
    throw new Error(
      "useCounter must be used within CounterProvider"
    );
  }

  return context;
}