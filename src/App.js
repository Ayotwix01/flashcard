import { useState } from "react";
export default function App() {
  return (
    <div className="App">
      <FlashCards />
    </div>
  );
}

const Questions = [
  {
    id: 3457,
    question: "What language is React based on?",
    answer: "JavaScript",
  },
  {
    id: 7336,
    question: "What are the building blocks of React apps?",
    answer: "Components",
  },
  {
    id: 8832,
    question: "What's the name of the syntax we use to describe a UI in React?",
    answer: "JSX",
  },
  {
    id: 1234,
    question:
      "What is the name of the tool that allows you to inspect a React app in the browser?",
    answer: "React Developer Tools",
  },
  {
    id: 5678,
    question:
      "What is the name of the hook that allows you to manage state in a functional component?",
    answer: "useState",
  },
  {
    id: 9101,
    question:
      "What is the name of the hook that allows you to perform side effects in a functional component?",
    answer: "useEffect",
  },
];

function FlashCards() {
  const [selectedId, setSelectedId] = useState(null);

  function handleClick(id) {
    setSelectedId(id !== selectedId ? id : null);
  }

  return (
    <div className="flashcards">
      {Questions.map((question) => (
        <div
          key={question.id}
          onClick={() => handleClick(question.id)}
          className={selectedId === question.id ? "selected" : ""}
        >
          <h3>
            {selectedId === question.id ? question.answer : question.question}
          </h3>
        </div>
      ))}
    </div>
  );
}
