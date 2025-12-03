import { useState, useEffect, useRef } from "react";
import { useEditor } from "./editor-context";
import { cn } from "@/lib/utils";
import { Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EditableTextProps {
  id: string;
  defaultContent: string;
  className?: string;
  as?: React.ElementType;
}

export function EditableText({ id, defaultContent, className, as: Component = "div" }: EditableTextProps) {
  const { isEditing, content, updateContent } = useEditor();
  const [value, setValue] = useState(content[id] || defaultContent);

  useEffect(() => {
    if (content[id]) {
      setValue(content[id]);
    }
  }, [content, id]);

  if (!isEditing) {
    return (
      <Component className={className} dangerouslySetInnerHTML={{ __html: value }} />
    );
  }

  return (
    <Component
      className={cn(
        className,
        "outline-dashed outline-2 outline-primary/50 hover:outline-primary p-1 rounded hover:bg-white/5 cursor-text min-w-[20px] min-h-[20px]"
      )}
      contentEditable
      suppressContentEditableWarning
      onBlur={(e: React.FocusEvent<HTMLElement>) => {
        const newValue = e.target.innerHTML;
        setValue(newValue);
        updateContent(id, newValue);
      }}
      dangerouslySetInnerHTML={{ __html: value }}
    />
  );
}

interface EditableImageProps {
  id: string;
  src: string;
  alt: string;
  className?: string;
}

export function EditableImage({ id, src: defaultSrc, alt, className }: EditableImageProps) {
  const { isEditing, content, updateContent } = useEditor();
  const [src, setSrc] = useState(content[id] || defaultSrc);
  const [hasError, setHasError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (content[id] !== undefined) {
      setSrc(content[id]);
      setHasError(false);
    }
  }, [content, id]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setSrc(result);
        setHasError(false);
        updateContent(id, result);
      };
      reader.readAsDataURL(file);
    }
  };

  const showImage = src && !hasError;

  return (
    <div className={cn("relative group min-h-[100px] bg-secondary/5 overflow-hidden", className)}>
      {showImage ? (
        <img 
          src={src} 
          alt={alt} 
          className={cn("w-full h-full object-cover", className)} 
          onError={() => setHasError(true)}
        />
      ) : (
        <div className={cn("w-full h-full flex flex-col items-center justify-center bg-secondary/10 text-muted-foreground p-4", className)}>
          <Upload className="w-8 h-8 opacity-50 mb-2" />
          <span className="text-xs uppercase tracking-wider opacity-70">
            {hasError ? "Image Error" : "Upload Image"}
          </span>
        </div>
      )}
      
      {isEditing && (
        <div 
          className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-50 cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            fileInputRef.current?.click();
          }}
        >
          <Button 
            variant="secondary" 
            size="sm" 
            className="gap-2 pointer-events-none shadow-xl"
          >
            <Upload className="w-4 h-4" /> {showImage ? "Change Photo" : "Upload Photo"}
          </Button>
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept="image/*"
            onChange={handleFileChange}
          />
        </div>
      )}
    </div>
  );
}