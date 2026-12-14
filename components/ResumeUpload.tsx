"use client";

import React from 'react'
import { useState } from "react";

function ResumeUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setDragging] = useState(false);

   const validateFile = (selectedFile: File) => {
      const maxFileSize = 10 * 1024 * 1024; // 10MB in bytes

    if (selectedFile.size > maxFileSize) {
        console.error('File size exceeds the limit.');
        alert('File size exceeds the limit of 10MB. Please select a smaller file.');
        return;
    }

    }


  const handlefileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) {
        return;
    }

   

    

    if (selectedFile) {
      setFile(selectedFile);
      console.log('Selected file:', selectedFile.name);
    }

   
    

    


  
}

const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setDragging(false);
    }

    const handleDrop =(e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setDragging(false);

      const droppedFile = e.dataTransfer.files[0];

      console.log(droppedFile)

      if (!droppedFile) return;

      validateFile(droppedFile)




    }
    return (
    <div
    onDragOver={handleDragOver}
    onDragLeave={handleDragLeave}
    onDrop={handleDrop}

    className={`border-2 p-10 text-center border-dashed rounded-xl 
    transition-colors ${
      isDragging
      ? "border-blue-400 bg-blue-50"
      : "border-gray-300"
    }`}

    
    
    >
      <p className='text-large font-semibold'>
        Drag and Drop here
        </p>
        <input 
        type="file"
        accept=".pdf"
        onChange={handlefileChange}
       
    />
    {file && <p>Selected file: {file.name}</p>}
    </div>
    
  )
}

export default ResumeUpload;