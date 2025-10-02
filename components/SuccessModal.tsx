
import React from 'react';

interface SuccessModalProps {
  onClose: () => void;
}

const SuccessModal: React.FC<SuccessModalProps> = ({ onClose }) => {
  const handleDonate = () => {
    window.open('https://drive.google.com/file/d/1HdeZjZ9v3qI67CPjqCoZ_Nk81e3Y16Mc/view', '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 animate-fade-in"
      style={{ animationDuration: '0.3s' }}
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="bg-white rounded-2xl p-8 shadow-2xl w-full max-w-md relative text-center border border-violet-200 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute -top-4 -left-4 text-4xl transform -rotate-12 select-none" aria-hidden="true">
            🎑
        </div>

        <button 
          onClick={onClose}
          className="absolute top-2 right-2 text-slate-400 hover:text-violet-600 transition-colors p-1 rounded-full"
          aria-label="Đóng"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <h2 className="text-2xl font-bold text-violet-700 mb-4">
          ✨ Tạo ảnh thành công!
        </h2>
        
        <p className="text-slate-600 mb-6 leading-relaxed">
          Đây là App tạo ảnh Trung Thu của 100 Ngày khởi nghiệp.
          <br />
          Nếu thấy hữu ích, một khoản donate nhỏ sẽ là nguồn động lực lớn để Huy tiếp tục phát triển và duy trì. Cảm ơn bạn rất nhiều!
        </p>

        <button
          onClick={handleDonate}
          className="w-full mt-2 py-3 px-4 bg-violet-600 text-white font-bold rounded-lg text-lg hover:bg-violet-700 transition-transform transform hover:scale-105 shadow-lg hover:shadow-violet-400/50 flex items-center justify-center gap-2"
        >
          <span>Donate cho Huy</span>
          <span role="img" aria-label="heart">❤️</span>
        </button>
      </div>
    </div>
  );
};

export default SuccessModal;