import React from 'react';
import type { UploadedImage } from '../types';
import type { Gender } from '../constants';

interface ControlPanelProps {
  gender: Gender;
  onGenderChange: (gender: Gender) => void;
  scenes: string[];
  outfits: string[];
  posesData: string[];
  uploadedImage: UploadedImage | null;
  onImageUpload: (image: UploadedImage) => void;
  aspectRatio: string;
  setAspectRatio: (ratio: string) => void;
  scene: string;
  setScene: (scene: string) => void;
  outfit: string;
  setOutfit: (outfit: string) => void;
  poses: string[];
  setPoses: (poses: string[]) => void;
  customPrompt: string;
  setCustomPrompt: (prompt: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="mb-6">
    <h3 className="text-lg font-bold text-red-700 border-b-2 border-red-200 pb-2 mb-4">{title}</h3>
    {children}
  </div>
);

const ControlPanel: React.FC<ControlPanelProps> = ({
  gender,
  onGenderChange,
  scenes,
  outfits,
  posesData,
  uploadedImage,
  onImageUpload,
  aspectRatio,
  setAspectRatio,
  scene,
  setScene,
  outfit,
  setOutfit,
  poses,
  setPoses,
  customPrompt,
  setCustomPrompt,
  onGenerate,
  isLoading,
}) => {
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageUpload({
          file,
          base64: (reader.result as string).split(',')[1],
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePoseChange = (pose: string) => {
    setPoses(
      poses.includes(pose)
        ? poses.filter((p) => p !== pose)
        : [...poses, pose].slice(-2) // Keep max 2
    );
  };
  
  return (
    <div className="p-6 bg-white rounded-lg border border-slate-200 h-full overflow-y-auto">
      <Section title="1. Chọn giới tính">
        <div className="grid grid-cols-3 gap-2">
          {(['Nữ', 'Nam', 'Bé'] as Gender[]).map((g) => (
            <button
              key={g}
              onClick={() => onGenderChange(g)}
              disabled={isLoading}
              className={`p-2 text-sm rounded-md border text-center transition-all ${
                gender === g
                  ? 'bg-red-600 text-white border-red-600 font-bold'
                  : 'bg-white border-slate-300 text-slate-700 hover:border-red-400'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </Section>

      <Section title="2. Tải ảnh chân dung">
        <div className="w-full p-4 border-2 border-dashed border-slate-300 rounded-lg text-center cursor-pointer hover:border-red-400 hover:bg-red-50 transition-colors">
          <input
            type="file"
            id="imageUpload"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
            disabled={isLoading}
          />
          <label htmlFor="imageUpload" className="cursor-pointer">
            {uploadedImage ? (
              <img
                src={`data:image/jpeg;base64,${uploadedImage.base64}`}
                alt="Preview"
                className="w-32 h-32 object-cover mx-auto rounded-md mb-2"
              />
            ) : (
                 <div className="w-32 h-32 bg-slate-200 mx-auto rounded-md mb-2 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                </div>
            )}
            <p className="text-red-600 font-semibold">{uploadedImage ? "Thay đổi ảnh" : "Chọn ảnh"}</p>
            <p className="text-xs text-slate-500 mt-1">Upload ảnh rõ mặt, sáng</p>
          </label>
        </div>
      </Section>
      
      <Section title="3. Chọn tỷ lệ ảnh">
        <div className="grid grid-cols-3 gap-2">
          {(['1:1', '4:5', '9:16']).map((ratio) => (
            <button
              key={ratio}
              onClick={() => setAspectRatio(ratio)}
              disabled={isLoading}
              className={`p-2 text-sm rounded-md border text-center transition-all ${
                aspectRatio === ratio
                  ? 'bg-red-600 text-white border-red-600 font-bold'
                  : 'bg-white border-slate-300 text-slate-700 hover:border-red-400'
              }`}
            >
              {ratio}
            </button>
          ))}
        </div>
      </Section>

      <Section title="4. Chọn bối cảnh Trung Thu" key={`scenes-${gender}`}>
        <div className="grid grid-cols-2 gap-2 animate-fade-in" style={{animationDuration: '0.5s'}}>
          {scenes.map((s) => (
            <button
              key={s}
              onClick={() => setScene(s)}
              disabled={isLoading}
              className={`p-2 text-sm rounded-md border text-left transition-all ${
                scene === s
                  ? 'bg-red-600 text-white border-red-600 font-bold'
                  : 'bg-white border-slate-300 text-slate-700 hover:border-red-400'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </Section>
      
      <Section title="5. Chọn trang phục" key={`outfits-${gender}`}>
        <div className="grid grid-cols-2 gap-2 animate-fade-in" style={{animationDuration: '0.5s'}}>
          {outfits.map((o) => (
            <button
              key={o}
              onClick={() => setOutfit(o)}
              disabled={isLoading}
              className={`p-2 text-sm rounded-md border text-left transition-all ${
                outfit === o
                  ? 'bg-red-600 text-white border-red-600 font-bold'
                  : 'bg-white border-slate-300 text-slate-700 hover:border-red-400'
              }`}
            >
              {o}
            </button>
          ))}
        </div>
      </Section>
      
      <Section title="6. Chọn tư thế (chọn tối đa 2)" key={`poses-${gender}`}>
        <div className="grid grid-cols-2 gap-2 animate-fade-in" style={{animationDuration: '0.5s'}}>
          {posesData.map((p) => (
            <button
              key={p}
              onClick={() => handlePoseChange(p)}
              disabled={isLoading}
              className={`p-2 text-sm rounded-md border text-left transition-all flex items-center justify-between ${
                poses.includes(p)
                  ? 'bg-red-600 text-white border-red-600 font-bold'
                  : 'bg-white border-slate-300 text-slate-700 hover:border-red-400'
              }`}
            >
              <span>{p}</span>
              {poses.includes(p) && <span className="text-white text-xs">✓</span>}
            </button>
          ))}
        </div>
      </Section>

      <Section title="7. Thêm yêu cầu riêng (tùy chọn)">
        <textarea
          value={customPrompt}
          onChange={(e) => setCustomPrompt(e.target.value)}
          disabled={isLoading}
          rows={3}
          className="w-full p-2 bg-slate-100 border border-slate-300 text-slate-800 rounded-md focus:ring-1 focus:ring-red-500 focus:border-red-500 transition-colors"
          placeholder="Ví dụ: thêm một chú thỏ trắng, tóc búi cao..."
        />
      </Section>

      <button
        onClick={onGenerate}
        disabled={!uploadedImage || isLoading}
        className="w-full mt-4 py-3 px-4 bg-red-600 text-white font-bold rounded-lg text-lg hover:bg-red-700 transition-colors disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed flex items-center justify-center"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Đang xử lý...
          </>
        ) : (
          "Tạo ảnh"
        )}
      </button>
    </div>
  );
};

export default ControlPanel;