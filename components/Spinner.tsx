
import React from 'react';

const Spinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-4 text-center">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-red-500"></div>
      <h3 className="text-xl font-semibold text-red-600 animate-fade-in" style={{animationDuration: '0.8s'}}>Đang tạo ảnh...</h3>
      <p className="text-slate-500 animate-fade-in" style={{animationDuration: '0.8s', animationDelay: '0.2s'}}>Quá trình này có thể mất một vài phút. Vui lòng không đóng cửa sổ.</p>
    </div>
  );
};

export default Spinner;