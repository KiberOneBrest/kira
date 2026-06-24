"use client";

import { useState, useEffect } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({
    mystery: "",
    animal: "",
    music: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // 'success' или 'error'

  // Автоматическое скрытие сообщения через 5 секунд
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        setMessage("");
        setMessageType("");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
    // Очищаем сообщение при изменении формы
    if (message) {
      setMessage("");
      setMessageType("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setMessageType("");

    try {
      const res = await fetch("/api/send-form", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Ошибка отправки");
      }

      setMessage(data.message || "✅ Успешно отправлено!");
      setMessageType("success");
      
      // Очищаем форму после успешной отправки
      setForm({
        mystery: "",
        animal: "",
        music: "",
      });
    } catch (err) {
      console.error("Ошибка:", err);
      setMessage(err.message || "❌ Ошибка отправки");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto p-6 bg-black text-white shadow-xl rounded-xl space-y-4 border border-gray-700"
    >
      <h2 className="text-2xl font-bold text-center bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
        📝 Анкета
      </h2>

      <div>
        <label htmlFor="mystery" className="block text-sm font-medium text-gray-300 mb-1">
          🔮 Любимая мистика
        </label>
        <input
          type="text"
          id="mystery"
          name="mystery"
          placeholder="Например: Призраки, НЛО..."
          value={form.mystery}
          onChange={handleChange}
          className="w-full p-2 rounded bg-gray-900 border border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          required
        />
      </div>

      <div>
        <label htmlFor="animal" className="block text-sm font-medium text-gray-300 mb-1">
          🐾 Любимое животное
        </label>
        <input
          type="text"
          id="animal"
          name="animal"
          placeholder="Например: Панда, Дельфин..."
          value={form.animal}
          onChange={handleChange}
          className="w-full p-2 rounded bg-gray-900 border border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          required
        />
      </div>

      <div>
        <label htmlFor="music" className="block text-sm font-medium text-gray-300 mb-1">
          🎵 Любимая музыкальная группа
        </label>
        <input
          type="text"
          id="music"
          name="music"
          placeholder="Например: Beatles, Nirvana..."
          value={form.music}
          onChange={handleChange}
          className="w-full p-2 rounded bg-gray-900 border border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          required
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded hover:from-blue-700 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? (
          <span className="flex items-center justify-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Отправка...
          </span>
        ) : (
          "🚀 Отправить"
        )}
      </button>

      {message && (
        <div className={`text-center p-2 rounded ${
          messageType === "success" 
            ? "text-green-400 bg-green-950/50" 
            : messageType === "error"
            ? "text-red-400 bg-red-950/50"
            : "text-gray-400"
        }`}>
          {message}
        </div>
      )}
    </form>
  );
}