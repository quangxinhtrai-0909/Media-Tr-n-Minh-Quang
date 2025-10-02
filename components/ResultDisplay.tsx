
import React, { useState } from 'react';
import Spinner from './Spinner';
import { DownloadIcon, RegenerateIcon, EyeIcon } from './icons';
import ImagePreviewModal from './ImagePreviewModal';

interface ResultDisplayProps {
  generatedImages: string[] | null;
  isLoading: boolean;
  onRegenerate: () => void;
  error: string | null;
}

const ImageCard: React.FC<{ src: string; onPreview: () => void; onDownload: () => void; index: number; }> = ({ src, onPreview, onDownload, index }) => {
    return (
        <div 
          className="aspect-square bg-white rounded-lg overflow-hidden relative group border border-slate-200 animate-fade-in"
          style={{ animationDelay: `${index * 100}ms` }}
        >
            <img 
              src={`data:image/png;base64,${src}`} 
              alt="Generated Mid-Autumn Portrait" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                <button onClick={onPreview} className="p-3 bg-white/20 rounded-full text-white hover:bg-white/30 transition-colors" title="Xem trước">
                    <EyeIcon className="w-6 h-6" />
                </button>
                <button onClick={onDownload} className="p-3 bg-white/20 rounded-full text-white hover:bg-white/30 transition-colors" title="Tải về">
                    <DownloadIcon className="w-6 h-6" />
                </button>
            </div>
        </div>
    );
};


const ResultDisplay: React.FC<ResultDisplayProps> = ({ generatedImages, isLoading, onRegenerate, error }) => {
    const [previewSrc, setPreviewSrc] = useState<string | null>(null);

    const handleDownload = (base64: string, index: number) => {
        const link = document.createElement('a');
        link.href = `data:image/png;base64,${base64}`;
        link.download = `anh-trung-thu-ai-${index + 1}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleDownloadAll = () => {
        generatedImages?.forEach((img, index) => {
            handleDownload(img, index);
        });
    };
  
    const renderContent = () => {
        if (isLoading) {
            return <Spinner />;
        }
        if (error) {
            return <div className="text-center text-red-400">
                <h3 className="text-xl font-semibold">Đã xảy ra lỗi</h3>
                <p>{error}</p>
                 <button onClick={onRegenerate} className="mt-4 flex items-center mx-auto gap-2 px-4 py-2 bg-slate-200 text-slate-700 rounded-md hover:bg-slate-300 hover:text-red-600 transition-colors">
                    <RegenerateIcon className="w-5 h-5" />
                    <span>Thử lại</span>
                </button>
            </div>
        }
        if (generatedImages) {
            return (
                <div className="flex flex-col gap-4 w-full h-full">
                    <div className="flex flex-wrap items-center gap-2">
                        <button 
                            onClick={handleDownloadAll}
                            className="flex items-center gap-2 px-3 py-1.5 bg-red-600 text-white font-semibold rounded-md hover:bg-red-700 transition-colors text-sm"
                        >
                            <DownloadIcon className="w-4 h-4" />
                            <span>Tải tất cả</span>
                        </button>
                        <button onClick={onRegenerate} className="flex items-center gap-2 px-3 py-1.5 bg-slate-200 text-slate-700 rounded-md hover:bg-slate-300 hover:text-red-600 transition-colors text-sm">
                            <RegenerateIcon className="w-4 h-4" />
                            <span>Tạo lại</span>
                        </button>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {generatedImages.map((img, index) => (
                            <ImageCard 
                                key={index} 
                                src={img} 
                                onPreview={() => setPreviewSrc(img)}
                                onDownload={() => handleDownload(img, index)}
                                index={index}
                            />
                        ))}
                    </div>
                </div>
            );
        }
        return (
            <div className="text-center text-slate-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-24 w-24" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                <h3 className="mt-4 text-xl font-semibold text-slate-700">Kết quả sẽ được hiển thị ở đây</h3>
                <p className="mt-1">Hoàn thành các bước bên trái để bắt đầu tạo ảnh.</p>
            </div>
        );
    };

    return (
        <>
            <div className="p-6 h-full flex items-center justify-center">
                {renderContent()}
            </div>
            {previewSrc && <ImagePreviewModal imageSrc={previewSrc} onClose={() => setPreviewSrc(null)} />}
        </>
    );
};

export default ResultDisplay;