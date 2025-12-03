import React, { createContext, useContext, useState, useEffect } from "react";

interface EditorContextType {
  isEditing: boolean;
  toggleEditing: () => void;
  content: Record<string, string>;
  updateContent: (id: string, value: string) => void;
}

const EditorContext = createContext<EditorContextType | undefined>(undefined);

export function EditorProvider({ children }: { children: React.ReactNode }) {
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState<Record<string, string>>({});

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("site_content");
    if (saved) {
      try {
        setContent(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved content", e);
      }
    }
  }, []);

  const toggleEditing = () => setIsEditing(!isEditing);

  const updateContent = (id: string, value: string) => {
    const newContent = { ...content, [id]: value };
    setContent(newContent);
    try {
      localStorage.setItem("site_content", JSON.stringify(newContent));
    } catch (e) {
      console.error("Failed to save content to localStorage", e);
      // Don't crash the app if quota exceeded
    }
  };

  return (
    <EditorContext.Provider value={{ isEditing, toggleEditing, content, updateContent }}>
      {children}
    </EditorContext.Provider>
  );
}

export function useEditor() {
  const context = useContext(EditorContext);
  if (!context) {
    throw new Error("useEditor must be used within an EditorProvider");
  }
  return context;
}