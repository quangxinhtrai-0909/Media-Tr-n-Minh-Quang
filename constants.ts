export type Gender = 'Nữ' | 'Nam' | 'Bé';

interface GenderConfig {
  scenes: string[];
  outfits: string[];
  outfitPrompts: Record<string, string>;
  poses: string[];
  promptPerson: string;
}

export const GENDER_CONFIG: Record<Gender, GenderConfig> = {
  'Nữ': {
    scenes: [
      "Đèn rồng",
      "Bến đình",
      "Phố đèn lồng",
      "Đêm chợ",
      "Cổ tích Hằng Nga",
      "Chị Hằng & Thỏ Trắng",
      "Trăng rằm bên hồ",
      "Ngõ đèn lồng",
      "Lễ hội múa lân",
      "Hào quang trăng",
      "Vẩy lụa & quạt đỏ",
      "Studio",
    ],
    outfitPrompts: {
      "Áo dài truyền thống (lụa, gấm)": "Áo dài truyền thống. Áo dài lụa trắng, hồng pastel hoặc đỏ đô: nhẹ nhàng, thanh lịch. Áo dài gấm in hoa sen, hoa đào, trăng rằm: cổ điển, sang trọng. Phụ kiện: quạt giấy, đèn ông sao, giỏ sen.",
      "Váy cách tân & hiện đại (yếm, voan)": "Váy cách tân & hiện đại. Váy yếm cách tân kết hợp chân váy xòe: trẻ trung. Đầm voan bồng bềnh màu pastel: mơ mộng. Set croptop + chân váy dài: hiện đại.",
      "Trang phục cổ phong / Hán phục": "Trang phục cổ phong hoặc Hán phục. Hán phục tay dài thướt tha: tone trắng, xanh ngọc, hồng đào. Trang phục cổ phong Việt (yếm đào, áo tứ thân) gợi hình ảnh chị Hằng.",
      "Concept 'chị Hằng – cung trăng'": "Concept 'chị Hằng – cung trăng'. Đầm maxi trắng hoặc vàng ánh kim. Trang phục ánh bạc kết hợp vương miện nguyệt quế. Make-up nhẹ, nhấn highlight.",
    },
    get outfits() {
      return [...Object.keys(this.outfitPrompts), "Ngẫu nhiên"];
    },
    poses: [
      "Cầm đèn lồng bằng một tay",
      "Nâng đèn lồng bằng hai tay",
      "Quay đầu mỉm cười",
      "Ngồi thưởng trà và bánh",
      "Bước nhẹ trên phố đêm",
      "Chắp tay thành nguyện ước",
      "Ôm hộp bánh Trung Thu",
      "Ngẫu nhiên",
    ],
    promptPerson: 'Vietnamese woman'
  },
  'Nam': {
    scenes: [
        "Phố cổ Hội An",
        "Bên giếng làng",
        "Sân đình ngày hội",
        "Quán trà vỉa hè",
        "Thả đèn hoa đăng",
        "Studio",
        "Dưới gốc đa",
        "Cầu Thê Húc",
    ],
    outfitPrompts: {
        "Áo dài cách tân nam": "Áo dài cách tân nam bằng lụa hoặc gấm, màu trầm như xanh đậm, đen, hoặc trắng, họa tiết tối giản.",
        "Áo sơ mi & quần tây": "Áo sơ mi trắng hoặc màu pastel, quần tây. Phong cách lịch lãm, hiện đại.",
        "Trang phục cổ phong nam": "Trang phục cổ phong nam, áo choàng dài, tóc búi cao, mang phong thái nho sĩ.",
        "Bộ bà ba": "Bộ bà ba nam màu nâu hoặc đen, khăn rằn quấn cổ, đậm chất Nam Bộ.",
    },
    get outfits() {
      return [...Object.keys(this.outfitPrompts), "Ngẫu nhiên"];
    },
    poses: [
        "Đứng chắp tay sau lưng",
        "Ngồi trầm tư bên ấm trà",
        "Cầm quạt giấy",
        "Nhìn xa xăm",
        "Chơi cờ tướng",
        "Dắt tay em nhỏ",
        "Ngẫu nhiên",
    ],
    promptPerson: 'Vietnamese man'
  },
  'Bé': {
    scenes: [
        "Rước đèn ông sao",
        "Sân nhà đêm trăng",
        "Phá cỗ Trung Thu",
        "Xem múa lân",
        "Bên cây đa",
        "Cổ tích",
        "Chụp trong Studio concept Trung thu",
        "Thả đèn hoa đăng",
    ],
    outfitPrompts: {
        "Áo dài khăn xếp (bé trai)": "Bé trai mặc áo dài gấm màu đỏ hoặc vàng, đầu đội khăn xếp.",
        "Váy công chúa (bé gái)": "Bé gái mặc váy công chúa xòe bồng bềnh màu hồng pastel hoặc trắng.",
        "Bộ quần áo chú Cuội": "Trang phục cách điệu giống chú Cuội, tay cầm rìu đồ chơi, ngồi gốc cây đa.",
        "Áo và váy yếm cách điệu cho bé gái": "Áo và váy yếm cách điệu cho bé gái, chất liệu linen hoặc cotton, màu sắc tươi sáng như vàng, hồng, xanh mint.",
    },
    get outfits() {
      return [...Object.keys(this.outfitPrompts), "Ngẫu nhiên"];
    },
    poses: [
        "Cầm đèn ông sao cười tươi",
        "Ngồi trên thảm cỏ",
        "Chạy nhảy tung tăng",
        "Chắp tay ngắm trăng",
        "Cầm lồng đèn nhìn lên",
        "Ngồi ôm bánh trung thu",
        "Thưởng thức bánh trung thu",
        "Đánh trống trung thu",
        "Ngẫu nhiên",
    ],
    promptPerson: 'Vietnamese child'
  }
};