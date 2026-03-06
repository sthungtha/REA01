import React, { useState } from "react";
import Card from "../../components/Card";
import DarkModeToggle from "../../components/DarkModeToggle";

const Activity6 = () => {
  const [dark, setDark] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    buttonText: "",
    imageUrl: "",
  });

  const [cards, setCards] = useState([
    {
      title: "React Development",
      description:
        "Learn how to build web applications with React and Tailwind CSS.",
      buttonText: "Learn More",
      imageUrl: "https://picsum.photos/00?random=1",
    },
    {
      title: "Tailwind CSS Mastery",
      description:
        "Master the art of rapid UI development with Tailwind CSS.",
      buttonText: "Explore",
      imageUrl: "https://picsum.photos/00?random=2",
    },
  ]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function addCard() {
    if (!form.title || !form.description || !form.buttonText || !form.imageUrl)
      return;

    setCards([...cards, form]);
    setForm({
      title: "",
      description: "",
      buttonText: "",
      imageUrl: "",
    });
  }

  return (
    <div className={dark ? "dark" : ""}>
      <div className="p-4 rounded-lg dark:bg-gray-900 dark:text-white transition">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Activity 6 – Card Application</h2>
          <DarkModeToggle dark={dark} setDark={setDark} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <input
            name="title"
            placeholder="Title"
            value={form.title}
            onChange={handleChange}
            className="p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
          />
          <input
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            className="p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
          />
          <input
            name="buttonText"
            placeholder="Button Text"
            value={form.buttonText}
            onChange={handleChange}
            className="p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
          />
          <input
            name="imageUrl"
            placeholder="Image URL"
            value={form.imageUrl}
            onChange={handleChange}
            className="p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
          />
        </div>

        <button
          onClick={addCard}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Add Card
        </button>

        <div className="flex flex-wrap justify-center mt-6">
          {cards.map((card, index) => (
            <Card key={index} {...card} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Activity6;


