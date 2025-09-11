"use client";

import { useEffect, useState } from "react";

type Props = {
  onFilesChange: (files: FileList | null) => void;
};

export default function ImageUploader({ onFilesChange }: Props) {
  const [previews, setPreviews] = useState<string[]>([]);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    onFilesChange(files);
    if (!files) {
      setPreviews([]);
      return;
    }
    const urls = Array.from(files).map((f) => URL.createObjectURL(f));
    setPreviews(urls);
  };

  useEffect(() => {
    return () => {
      previews.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [previews]);

  return (
    <div className="space-y-2">
      <input type="file" multiple accept="image/*" onChange={onChange} className="block text-sm" />
      {previews.length > 0 && (
        <div className="grid grid-cols-3 gap-2">
          {previews.map((src, i) => (
            <img key={i} src={src} alt="preview" className="h-24 w-full object-cover rounded-lg border border-black/10" />
          ))}
        </div>
      )}
    </div>
  );
}


