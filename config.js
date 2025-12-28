/* config.template.js - FILE TEMPLATE
   App Electron sẽ replace 
*/
const WEDDING_CONFIG = {
  groomName: "Nam Khánh",
  brideName: "Thảo My",

  weddingDate: "2026-01-14 11:00",
  location: "614 Lạc Long Quân, Tây Hồ , Hà Nội",

  // link mở ngoài (mở app Google Maps trên điện thoại)
  mapUrl: "https://maps.app.goo.gl/wraQgiHCVYBUq5Zm9",

  // link embed hiển thị trực tiếp trong trang
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1383.872225736857!2d105.81484370618148!3d21.0744540007233!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135aaee7606e395%3A0x3b01b3bea4c6871b!2zQsOjaSDEkeG7lyB4ZSwgNjE0IMSQLiBM4bqhYyBMb25nIFF1w6JuLCBQaMaw4budbmcsIFTDonkgSOG7kywgSMOgIE7hu5lpIDEwMDAwLCBWaeG7h3QgTmFt!5e1!3m2!1svi!2s!4v1766906921291!5m2!1svi!2s",

  heroImage: "assets/hero.jpg",
  doorLeft: "assets/A.png",
  doorRight: "assets/B.png",

  music: "assets/Music.mp3",

  effectImage: "assets/effect.png",
  effectEnabled: true,

  videoUrl: "https://www.youtube.com/embed/350WeVzuWrI",

  gallery: [
    { src: "assets/g1.jpg" },
    { src: "assets/g2.jpg" },
    { src: "assets/g3.jpg" },
    { src: "assets/g4.jpg" },
    { src: "assets/g5.jpg" },
    { src: "assets/g6.jpg" },
    { src: "assets/g7.jpg" },
    { src: "assets/g8.jpg" },
    { src: "assets/g9.jpg" },
    { src: "assets/g10.jpg" }
  ],

  invitation: {
    groomSide: {
      avatar: "assets/g1.jpg",
      name: "Nam Khánh",
      parents: "Bố: Nguyễn Văn Thuần<br>Mẹ: Nguyễn Thị Kim Tuyến",
      address: "Số nhà 5 Ngõ 1 phố kẻ giàn, phường đông Ngạc , Hà Nội"
    },
    brideSide: {
      avatar: "assets/g2.jpg",
      name: "Thảo My",
      parents: "Bố: Nguyễn Huy Hậu<br>Mẹ: Nguyễn Thị Thuý Lam",
      address: "ngách 123/8 đường Thuỵ Phương- phường Đông Ngạc-TP Hà Nội"
    }
  },

  qr: [
    {
      src: "assets/QR01.jpg",
      title: "Nguyễn Nam Khánh",
      info: "Xin trân thành cảm ơn",
    },
    {
      src: "assets/QR02.jpg",
      title: "Nguyễn Thảo My",
      info: "Xin trân thành cảm ơn"
    }
  ]
};
