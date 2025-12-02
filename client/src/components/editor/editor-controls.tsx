import { Button } from "@/components/ui/button";
import { useEditor } from "./editor-context";
import { Edit, Check, RotateCcw } from "lucide-react";
import { motion } from "framer-motion";

export function EditorControls() {
  const { isEditing, toggleEditing, updateContent } = useEditor();

  const handleReset = () => {
    if (confirm("Are you sure you want to reset all changes? This cannot be undone.")) {
      localStorage.removeItem("site_content");
      window.location.reload();
    }
  };

  return (
    <motion.div 
      className="fixed bottom-6 right-6 z-[100] flex gap-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {isEditing && (
        <Button 
          variant="destructive" 
          size="icon"
          onClick={handleReset}
          className="rounded-full shadow-lg"
          title="Reset All Changes"
        >
          <RotateCcw className="w-4 h-4" />
        </Button>
      )}
      
      <Button 
        onClick={toggleEditing}
        size="lg"
        className={`rounded-full shadow-xl transition-all duration-300 ${
          isEditing 
            ? "bg-green-500 hover:bg-green-600 text-white w-32" 
            : "bg-primary hover:bg-primary/90 text-white w-14"
        }`}
      >
        {isEditing ? (
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4" />
            <span>Done</span>
          </div>
        ) : (
          <Edit className="w-5 h-5" />
        )}
      </Button>
    </motion.div>
  );
}