import React, { useRef, useState } from "react";
import { UploadCloud, FileText, Trash2, CheckCircle2, AlertCircle, FileCode, X, Plus, PlayCircle } from "lucide-react";
import { UploadedFileItem } from "../types";

interface ResumeUploadSectionProps {
  files: UploadedFileItem[];
  setFiles: React.Dispatch<React.SetStateAction<UploadedFileItem[]>>;
  onExtractText: (fileItem: UploadedFileItem) => Promise<void>;
  onLoadSampleResumes: () => void;
}

export const ResumeUploadSection: React.FC<ResumeUploadSectionProps> = ({
  files,
  setFiles,
  onExtractText,
  onLoadSampleResumes,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      await processSelectedFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      await processSelectedFiles(Array.from(e.target.files));
    }
  };

  const processSelectedFiles = async (selectedFiles: File[]) => {
    const newItems: UploadedFileItem[] = [];

    for (const f of selectedFiles) {
      // Check duplicate
      if (files.some(existing => existing.name === f.name && existing.size === f.size)) {
        continue;
      }

      const item: UploadedFileItem = {
        id: "file-" + Date.now() + "-" + Math.random().toString(36).substring(2, 6),
        file: f,
        name: f.name,
        size: f.size,
        type: f.type || (f.name.endsWith(".pdf") ? "application/pdf" : "application/vnd.openxmlformats-officedocument.wordprocessingml.document"),
        status: "extracting"
      };

      newItems.push(item);
    }

    if (newItems.length === 0) return;

    setFiles(prev => [...prev, ...newItems]);

    // Extract text for each newly added file
    for (const item of newItems) {
      await onExtractText(item);
    }
  };

  const handleRemoveFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  const handleClearAll = () => {
    setFiles([]);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-md">
      <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold text-sm">
            Step 2
          </div>
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <UploadCloud className="w-5 h-5 text-indigo-400" />
              Upload Resumes (Multiple Files)
            </h2>
            <p className="text-xs text-slate-400">Select multiple PDF or DOCX candidate resumes simultaneously</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {files.length > 0 && (
            <button
              onClick={handleClearAll}
              className="text-xs text-rose-400 hover:text-rose-300 font-medium px-2.5 py-1 rounded-lg border border-rose-500/20 bg-rose-500/10 hover:bg-rose-500/20 transition-all"
            >
              Clear All ({files.length})
            </button>
          )}

          <button
            onClick={onLoadSampleResumes}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 hover:bg-indigo-500/20 text-xs font-semibold transition-all"
          >
            <PlayCircle className="w-3.5 h-3.5 text-indigo-400" />
            Load Demo Resumes
          </button>
        </div>
      </div>

      {/* Drag & Drop Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
          isDragging
            ? "border-cyan-400 bg-cyan-500/10 scale-[1.01]"
            : "border-slate-700 hover:border-slate-500 bg-slate-950/60 hover:bg-slate-950"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".pdf,.docx,.doc,.txt"
          onChange={handleFileSelect}
          className="hidden"
        />

        <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 mx-auto flex items-center justify-center mb-4">
          <UploadCloud className="w-7 h-7" />
        </div>

        <h3 className="text-base font-bold text-white mb-1">
          Drag & Drop Resumes Here
        </h3>
        <p className="text-xs text-slate-400 mb-3">
          or <span className="text-cyan-400 underline font-semibold">Browse Files</span> from your device
        </p>
        <p className="text-[11px] text-slate-500">
          Supported formats: <span className="text-slate-300">PDF, DOCX</span> (Max 15MB per file)
        </p>
      </div>

      {/* Uploaded File List */}
      {files.length > 0 && (
        <div className="mt-6 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold px-1 mb-2">
            <span>Uploaded Files ({files.length})</span>
            <span>Status</span>
          </div>

          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {files.map((fileItem) => (
              <div
                key={fileItem.id}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-cyan-400 shrink-0">
                    {fileItem.name.endsWith(".pdf") ? (
                      <FileText className="w-4 h-4 text-cyan-400" />
                    ) : (
                      <FileCode className="w-4 h-4 text-indigo-400" />
                    )}
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white truncate">{fileItem.name}</p>
                    <p className="text-[10px] text-slate-400">
                      {formatFileSize(fileItem.size)} • {fileItem.name.endsWith(".pdf") ? "PDF Document" : "DOCX Document"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {fileItem.status === "extracting" && (
                    <span className="flex items-center gap-1.5 text-xs text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20 font-medium">
                      <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                      Extracting text...
                    </span>
                  )}

                  {(fileItem.status === "ready" || fileItem.status === "completed") && (
                    <span className="flex items-center gap-1 text-xs text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      ✓ Ready
                    </span>
                  )}

                  {fileItem.status === "error" && (
                    <span className="flex items-center gap-1 text-xs text-rose-400 bg-rose-500/10 px-2.5 py-1 rounded-full border border-rose-500/20 font-medium">
                      <AlertCircle className="w-3.5 h-3.5" />
                      Extraction Failed
                    </span>
                  )}

                  <button
                    onClick={() => handleRemoveFile(fileItem.id)}
                    className="p-1 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                    title="Remove file"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
