// Sources officielles BYD
import { set, range } from "./helpers.js";

const M = "https://www.byd.com/material/byd-site/";

export default [
  {
    id: "byd-song-plus-dmi",
    brand: "BYD",
    name: "BYD Song Plus DM-i",
    priority: true,
    source: "https://www.byd.com/mea/car/song-plus-dmi-en.html",
    images: set(M + "en-qa/product/byd-song-plus-dm-i-1.5t/pc/", [
      "banner-key-vision-pc.jpg",
      "banner-ocean-exterior-pc.jpg",
      "minor-part-ocean-face-pc.jpg",
      "banner-bottom-optional-pc.jpg",
      "banner-bottom-optional-adjust-pc.jpg",
      "banner-spacious-interior-pc.jpg",
      "minor-part-control-center-pc.jpg",
      "banner-smart-tech-pc.jpg",
      "banner-ultra-safe-pc.jpg",
    ], "Photos officielles"),
    videos: [
      { type: "mp4", title: "Vidéo de présentation officielle", url: M + "en-qa/product/byd-song-plus-dm-i-1.5t/pc/video-pc.mp4" },
    ],
  },
  {
    id: "byd-sealion-6-dmi",
    brand: "BYD",
    name: "BYD Sealion 6 DM-i",
    source: "https://www.byd.com/en-hk/car/sealion6",
    images: set(M + "hk/product/sealion6/", [
      "PC-1.jpg", "PC-2.jpg", "PC-3%20.jpg", "PC-4.jpg", "PC-4-1.jpg", "PC-4-2.jpg", "PC-4-3.jpg",
      "PC-4-4.jpg", "PC-5.jpg", "PC-5-1.jpg", "PC-5-2.jpg", "PC-6.jpg", "PC-7.jpg",
    ], "Photos officielles"),
    videos: [],
  },
  {
    id: "byd-shark-6",
    brand: "BYD",
    name: "BYD Shark 6",
    priority: true,
    source: "https://www.byd.com/en-ae/car/shark-6",
    images: [
      ...set(M + "za/product/shark-6/", ["banner/shark-hero.jpg", "banner/shark6-pc-1.png", "details/front.jpg", "details/rear.jpg", "details/running-board.jpg", "details/tray-open.jpg"], "Extérieur"),
      ...set(M + "en-qa/product/shark/exterior/", ["Banner5-DMO-PC21.jpg", "5-pc.jpg"], "Extérieur"),
      ...set(M + "en-qa/product/shark/interior/", ["Banner%204-Interiorand%20Inteligence-PC2.jpg", "Minnor%20part%204-3-PC.jpg", "Minnor%20part4-1-6-PC.jpg"], "Intérieur"),
      ...set(M + "za/product/shark-6/details/", ["chassis.jpg", "underbody.jpg", "wishbone.jpg", "drive-modes.jpg", "braking.jpg", "ehs.jpg", "ctc.jpg", "range.jpg"], "Technologie"),
      ...set(M + "en-qa/product/shark/technology/", range(1, 4, ".png"), "Technologie"),
    ],
    videos: [
      { type: "mp4", title: "Vidéo promotionnelle officielle", url: M + "za/product/shark-6/video/shark-6-promo.mp4" },
    ],
  },
  {
    id: "byd-atto-3",
    brand: "BYD",
    name: "BYD Atto 3",
    source: "https://www.byd.com/en-ae/car/atto3",
    images: [
      ...set(M + "en-ae/product/atto3/", [
        "1111111.jpg", "backimg_pc.jpg", "6(1).jpg", "7.jpg", "8.jpg", "9.jpg", "10.jpg", "11.jpg", "12.jpg",
        "15.jpg", "16.jpg", "17.jpg", "24.jpg", "25.jpg", "27.jpg", "28.jpg", "29.jpg", "31.jpg",
        "F01-3.jpg", "F02-Sub07.jpg", "F10%20(1).jpg", "feature17-atto3.jpg",
      ], "Photos officielles"),
      ...set(M + "en-ae/product/atto3/atto3_v2/", ["Section05_PC.jpg", "Section06_PC.jpg", "Section07_PC.jpg", "Section08_PC.jpg"], "Détails"),
      ...set(M + "en-ae/product/atto3/", ["F04-Sub01.jpg", "F04-Sub02.jpg", "F04-Sub03.jpg"], "Détails"),
    ],
    videos: [
      { type: "mp4", title: "Séquence officielle 1", url: M + "en-ae/product/atto3/2.mp4" },
      { type: "mp4", title: "Séquence officielle 2", url: M + "en-ae/product/atto3/3.mp4" },
      { type: "mp4", title: "Séquence officielle 3", url: M + "en-ae/product/atto3/4.mp4" },
    ],
  },
  {
    id: "byd-dolphin",
    brand: "BYD",
    name: "BYD Dolphin",
    source: "https://www.byd.com/en-sa/car/dolphin",
    images: set(M + "en-sa/product/dolphin/pc/", [
      "section01.jpg", "section02.jpg", "section03.jpg", "section04.jpg", "section04.01.jpg",
      "section04.03.jpg", "section04.04.jpg", "section04.05.jpg", "section04.06.jpg", "section04.07.jpg",
    ], "Photos officielles"),
    videos: [],
  },
  {
    id: "byd-seal",
    brand: "BYD",
    name: "BYD Seal",
    source: "https://www.byd.com/en-ae/car/seal",
    images: [
      ...set(M + "en-ae/product/seal/pc/", [
        "section01.jpg", "section02.jpg", "section03.jpg", "section04.jpg", "section05.jpg",
        "section05_01.jpg", "section05_02.jpg", "section05_03.jpg", "section05_04.jpg", "section06.jpg", "section07.jpg",
      ], "Photos officielles"),
      ...set(M + "en-ae/product/seal/technology/", ["CTB.jpg"], "Technologie"),
    ],
    videos: [
      { type: "mp4", title: "Technologie iTAC (officielle)", url: M + "en-ae/product/seal/technology/iTAC%E6%8A%80%E6%9C%AF%E4%BB%8B%E7%BB%8D.mp4" },
    ],
  },
];
