
// This assumes pdfjsLib and mammoth are loaded globally from the CDN in index.html
declare const pdfjsLib: any;
declare const mammoth: any;

export const extractText = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = async (event) => {
      try {
        if (!event.target?.result) {
          return reject(new Error("Failed to read file."));
        }
        const arrayBuffer = event.target.result as ArrayBuffer;

        if (file.type === 'application/pdf') {
          const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
          let allText = '';
          for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            allText += textContent.items.map((item: any) => item.str).join(' ') + '\n';
          }
          resolve(allText);
        } else if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
          const result = await mammoth.extractRawText({ arrayBuffer });
          resolve(result.value);
        } else {
          reject(new Error("Unsupported file type. Please upload a PDF or DOCX file."));
        }
      } catch (error) {
        console.error("Error parsing file:", error);
        reject(new Error("Could not parse the document. It might be corrupted or protected."));
      }
    };

    reader.onerror = () => {
      reject(new Error("Error reading file."));
    };
    
    reader.readAsArrayBuffer(file);
  });
};
