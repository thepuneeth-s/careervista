import { useState } from "react";

export function useFileUpload() {
  const [files, setFiles] = useState<File[]>([]);

  function addFiles(nextFiles: File[]) {
    setFiles(nextFiles);
  }

  return { files, addFiles, setFiles };
}