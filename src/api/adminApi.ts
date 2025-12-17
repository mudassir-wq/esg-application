// src/api/adminApi.ts
export const adminApi = {
  createSection: async (token: string, data: any) => {
    const res = await fetch("http://localhost:3000/quiz/sections", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  addQuestion: async (token: string, sectionId: number, text: string) => {
    const res = await fetch(`http://localhost:3000/quiz/sections/${sectionId}/questions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ text }),
    });
    return res.json();
  },

  addOption: async (token: string, questionId: number, text: string, isCorrect: boolean) => {
    const res = await fetch(`http://localhost:3000/quiz/questions/${questionId}/options`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ text, isCorrect }),
    });
    return res.json();
  },

  deleteOption: async (token: string, optionId: number) => {
    const res = await fetch(`http://localhost:3000/quiz/questions/options/${optionId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.json();
  },
};
