import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, X } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

export default function ImageUploader() {
  const { uploadedImages, setImages } = useAppStore();
  const [previews, setPreviews] = useState<string[]>([]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setImages([...uploadedImages, ...acceptedFiles]);
    const newPreviews = acceptedFiles.map(file => URL.createObjectURL(file));
    setPreviews(prev => [...prev, ...newPreviews]);
  }, [uploadedImages, setImages]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] }
  });

  const removeImage = (idx: number) => {
    const newImgs = [...uploadedImages];
    const newPrevs = [...previews];
    newImgs.splice(idx, 1);
    newPrevs.splice(idx, 1);
    setImages(newImgs);
    setPreviews(newPrevs);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <div 
        {...getRootProps()} 
        className={`border-2 border-dashed rounded-xl p-16 text-center cursor-pointer transition-all duration-300 ${isDragActive ? 'border-primary bg-primary/10' : 'border-white/20 glass hover:border-primary/50'}`}
      >
        <input {...getInputProps()} />
        <UploadCloud className="w-20 h-20 mx-auto mb-6 text-primary opacity-80" />
        <h3 className="text-2xl font-bold mb-3">Drag & Drop images here</h3>
        <p className="text-foreground/60 w-3/4 mx-auto leading-relaxed">Upload multiple angles of your object for optimal photogrammetry reconstruction. Make sure lighting is even and features are clear.</p>
      </div>

      {previews.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-8 bg-black/20 p-6 rounded-2xl glass border border-white/5">
          {previews.map((src, i) => (
            <div key={i} className="relative group rounded-lg overflow-hidden glass border border-white/10 aspect-square shadow-md">
              <img src={src} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="preview" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex justify-center items-center backdrop-blur-sm">
                <button 
                  onClick={(e) => { e.stopPropagation(); removeImage(i); }} 
                  className="bg-red-500/80 hover:bg-red-500 p-2 rounded-full transform hover:scale-110 transition-all"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
