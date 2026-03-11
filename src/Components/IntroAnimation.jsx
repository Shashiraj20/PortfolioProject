import React, { useEffect, useMemo, useState } from "react";

export default function IntroAnimation({ onFinish }) {

  const greetings = useMemo(() => [
    "Hello",
    "नमस्ते",
    "Hola",
    "Bonjour",
    "Ciao",
    "Olá",
    "Здравствуйте",
    "Merhaba",
    "Γειά",
    "Hej",
    "Hallo",
    "Salam"
  ], []);

  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      if (index < greetings.length - 1) {
        setIndex((prev) => prev + 1);
      } else {
        clearInterval(interval);
        setVisible(false);
        if (onFinish) onFinish();
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [index, greetings, onFinish]);

  if (!visible) return null;

  return (
    <h1 style={{ textAlign: "center", marginTop: "20%" }}>
      {greetings[index]}
    </h1>
  );
}
