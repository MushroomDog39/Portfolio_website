export type WorkCategory =
  | "Brand Design"
  | "Advertising Design"
  | "Illustration"
  | "Layout / Typography"
  | "Photography"
  | "Web Design";

export type WorkImage = {
  src: string;
  thumbnailSrc: string;
  displaySrc: string;
  lightboxSrc: string;
  alt: string;
  width: number;
  height: number;
};

const workImage = (src: string, alt: string, width: number, height: number): WorkImage => {
  const base = withBasePath(src).replace(/\.[^.]+$/, "");
  return {
    src: withBasePath(src),
    thumbnailSrc: `${base}-640.webp`,
    displaySrc: `${base}-1280.webp`,
    lightboxSrc: `${base}-2400.webp`,
    alt,
    width,
    height
  };
};

export type GalleryGroup = {
  title: string;
  columns: 1 | 2 | 3;
  images: WorkImage[];
};

export type WorkItem = {
  id: string;
  title: string;
  englishTitle?: string;
  category: WorkCategory;
  year: string;
  tools: string[];
  role: string;
  concept: string;
  image: WorkImage;
  series?: WorkImage[];
  route?: string;
};

export type Project = WorkItem & {
  route: string;
  theme: "sage" | "lilac" | "mint";
  meta: string[];
  galleryGroups: GalleryGroup[];
  externalCta?: {
    label: string;
    href: string;
  };
};

export const contactEmail = "mor0000007@gmail.com";

export const categories: WorkCategory[] = [
  "Brand Design",
  "Advertising Design",
  "Illustration",
  "Layout / Typography",
  "Photography",
  "Web Design"
];

const delayIllustrations: WorkImage[] = [
  workImage("/assets/works/delay-or-deliver-dungeon/character-1.jpg", "拖延地牢地圖貼圖插畫一", 2480, 2480),
  workImage("/assets/works/delay-or-deliver-dungeon/character-2.jpg", "拖延地牢地圖貼圖插畫二", 2480, 2480),
  workImage("/assets/works/delay-or-deliver-dungeon/character-3.jpg", "拖延地牢地圖貼圖插畫三", 2480, 2480),
  workImage("/assets/works/delay-or-deliver-dungeon/character-4.jpg", "拖延地牢地圖貼圖插畫四", 2480, 2480),
  workImage("/assets/works/delay-or-deliver-dungeon/character-5.jpg", "拖延地牢地圖貼圖插畫五", 2480, 2480),
  workImage("/assets/works/delay-or-deliver-dungeon/character-6.jpg", "拖延地牢地圖貼圖插畫六", 2480, 2480)
];

const delayWebImages: WorkImage[] = [
  workImage("/assets/works/delay-or-deliver-dungeon/web-1.png", "心理測驗網頁視覺首頁", 1920, 1080),
  workImage("/assets/works/delay-or-deliver-dungeon/web-2.png", "心理測驗網頁視覺畫面一", 542, 1080),
  workImage("/assets/works/delay-or-deliver-dungeon/web-3.png", "心理測驗網頁視覺畫面二", 542, 1080)
];

export const projects: Project[] = [
  {
    id: "delay-or-deliver-dungeon",
    title: "拖延地牢",
    englishTitle: "Delay or Deliver Dungeon",
    category: "Illustration",
    year: "2026",
    tools: ["Photoshop", "VS Code", "illustrator"],
    role: "專案企劃 / 插畫 / 網頁視覺",
    concept: "以拖延症為主題，將待辦事項與心理狀態轉化為可探索的地牢世界，透過柔和插畫與互動測驗整理拖延者的內在感受。",
    route: "/projects/delay-or-deliver-dungeon",
    theme: "sage",
    meta: ["專案企劃與設計", "地圖插畫", "心理測驗網頁視覺"],
    image: workImage("/assets/works/delay-or-deliver-dungeon/package-1.jpg", "拖延地牢專案包裝成品", 6000, 4000),
    galleryGroups: [
      {
        title: "專案成品",
        columns: 2,
        images: [
          workImage("/assets/works/delay-or-deliver-dungeon/package-1.jpg", "拖延地牢包裝成品一", 6000, 4000),
          workImage("/assets/works/delay-or-deliver-dungeon/package-2.jpg", "拖延地牢包裝成品二", 6000, 4000)
        ]
      },
      { title: "拖延地牢地圖貼圖插畫", columns: 3, images: delayIllustrations },
      { title: "心理測驗網頁視覺", columns: 3, images: delayWebImages }
    ],
    externalCta: {
      label: "前往心理測驗網頁",
      href: "https://mushroomdog39.github.io/DDD-test/"
    }
  },
  {
    id: "follow-me-rental",
    title: "發囉蜜租車",
    category: "Brand Design",
    year: "2024",
    tools: ["Photoshop", "illustrator", "Brand Identity"],
    role: "品牌識別 / 主視覺 / 應用設計",
    concept: "以 Follow Me 的諧音與旗津旅行體驗為核心，建立親切活潑的租車品牌識別，延伸至旗幟、明信片與實際應用。",
    route: "/projects/follow-me-rental",
    theme: "mint",
    meta: ["品牌定位與識別", "Logo 設計", "應用 mockup"],
    image: workImage("/assets/works/follow-me-rental/key-visual.png", "發囉蜜租車品牌主視覺", 2480, 3508),
    galleryGroups: [
      {
        title: "品牌主視覺",
        columns: 1,
        images: [workImage("/assets/works/follow-me-rental/key-visual.png", "發囉蜜租車品牌主視覺", 2480, 3508)]
      },
      {
        title: "發囉蜜租車LOGO",
        columns: 3,
        images: [
          workImage("/assets/works/follow-me-rental/logo-color.png", "發囉蜜租車彩色 LOGO", 3249, 2028),
          workImage("/assets/works/follow-me-rental/logo-black.png", "發囉蜜租車黑色 LOGO", 3249, 2028),
          workImage("/assets/works/follow-me-rental/logo-white.png", "發囉蜜租車反白 LOGO", 3508, 2480)
        ]
      },
      {
        title: "LOGO模擬",
        columns: 3,
        images: [
          workImage("/assets/works/follow-me-rental/logo-mockup-color.png", "發囉蜜租車彩色 LOGO 模擬", 2300, 1471),
          workImage("/assets/works/follow-me-rental/logo-mockup-black.png", "發囉蜜租車黑色 LOGO 模擬", 2300, 1471),
          workImage("/assets/works/follow-me-rental/logo-mockup-white.png", "發囉蜜租車反白 LOGO 模擬", 2300, 1471)
        ]
      },
      {
        title: "品牌應用",
        columns: 2,
        images: [
          workImage("/assets/works/follow-me-rental/flag.png", "發囉蜜租車旗幟模擬", 5000, 4000),
          workImage("/assets/works/follow-me-rental/postcard.png", "發囉蜜租車明信片模擬", 3000, 2000)
        ]
      }
    ]
  },
  {
    id: "daydream-bookstore",
    title: "白日夢書店",
    category: "Brand Design",
    year: "2024",
    tools: ["Photoshop", "illustrator", "Brand Identity"],
    role: "品牌企劃 / 標準字 / 應用設計",
    concept: "以閱讀時暫離現實的白日夢狀態為靈感，透過柔和色彩、留白與標準字，建立安靜而帶有想像空間的書店識別。",
    route: "/projects/daydream-bookstore",
    theme: "lilac",
    meta: ["品牌企劃與識別", "VIS", "標準字與應用"],
    image: workImage("/assets/works/daydream-bookstore/vis.png", "白日夢書店品牌 VIS", 3508, 2480),
    galleryGroups: [
      {
        title: "品牌VIS",
        columns: 2,
        images: [
          workImage("/assets/works/daydream-bookstore/vis.png", "白日夢書店 VIS 主視覺", 3508, 2480),
          workImage("/assets/works/daydream-bookstore/vis-transparent.png", "白日夢書店透明背景 VIS", 3508, 2480)
        ]
      },
      {
        title: "標準字色彩組合",
        columns: 3,
        images: [
          workImage("/assets/works/daydream-bookstore/type-no-line.png", "白日夢書店標準字無底線", 3508, 2480),
          workImage("/assets/works/daydream-bookstore/type-1.png", "白日夢書店標準字色彩組合一", 3508, 2480),
          workImage("/assets/works/daydream-bookstore/type-2.png", "白日夢書店標準字色彩組合二", 3508, 2480)
        ]
      },
      {
        title: "品牌應用",
        columns: 1,
        images: [workImage("/assets/works/daydream-bookstore/fan.png", "白日夢書店扇子應用設計", 6973, 4371)]
      }
    ]
  }
];

const uccSeries: WorkImage[] = [
  workImage("/assets/works/advertising/ucc-1.png", "UCC 廣告視覺一", 2480, 3508),
  workImage("/assets/works/advertising/ucc-2.png", "UCC 廣告視覺二", 2480, 3508),
  workImage("/assets/works/advertising/ucc-3.png", "UCC 廣告視覺三", 2480, 3508)
];

const gogoroSeries: WorkImage[] = [
  workImage("/assets/works/advertising/ggr-1.png", "gogoro 廣告視覺一", 5791, 4134),
  workImage("/assets/works/advertising/gogoro-2.png", "gogoro 廣告視覺二", 5790, 4134)
];

const illustrationSeries: WorkImage[] = [
  workImage("/assets/works/illustration/illustration-1.png", "插畫練習一", 1536, 1728),
  workImage("/assets/works/illustration/illustration-2.jpg", "插畫練習二", 3200, 4000),
  workImage("/assets/works/illustration/illustration-3.png", "插畫練習三", 2800, 3500)
];

const layoutSeries: WorkImage[] = [
  workImage("/assets/works/layout/layout-1.jpg", "排版設計一", 1984, 2806),
  workImage("/assets/works/layout/layout-2.jpg", "排版設計二", 1984, 2806),
  workImage("/assets/works/layout/layout-3.png", "排版設計三", 2806, 3969),
  workImage("/assets/works/layout/layout-4.png", "排版設計四", 4961, 3508),
  workImage("/assets/works/layout/layout-5.jpg", "排版設計五", 4677, 3378),
  workImage("/assets/works/layout/layout-6.jpg", "排版設計六", 4677, 3378),
  workImage("/assets/works/layout/layout-7.jpg", "排版設計七", 4677, 3378),
  workImage("/assets/works/layout/layout-8.jpg", "排版設計八", 4677, 3378)
];

const photographySeries: WorkImage[] = [
  workImage("/assets/works/photography/photo-1.jpg", "攝影作品一", 4288, 2848),
  workImage("/assets/works/photography/photo-2.jpg", "攝影作品二", 4288, 2848),
  workImage("/assets/works/photography/photo-3.jpg", "攝影作品三", 4288, 2848),
  workImage("/assets/works/photography/photo-4.jpg", "攝影作品四", 4288, 2848),
  workImage("/assets/works/photography/photo-5.jpg", "攝影作品五", 4288, 2848),
  workImage("/assets/works/photography/photo-6.jpg", "攝影作品六", 2848, 4288),
  workImage("/assets/works/photography/photo-7.jpg", "攝影作品七", 4288, 2848),
  workImage("/assets/works/photography/photo-8.jpg", "攝影作品八", 4288, 2848)
];

export const workIndex: WorkItem[] = [
  ...projects,
  {
    id: "ucc-ad",
    title: "UCC 廣告視覺",
    category: "Advertising Design",
    year: "2024",
    tools: ["Photoshop"],
    role: "廣告視覺設計",
    concept: "以咖啡氛圍與產品印象建立系列廣告視覺。",
    image: uccSeries[0],
    series: uccSeries
  },
  {
    id: "gogoro-ad",
    title: "gogoro 廣告視覺",
    category: "Advertising Design",
    year: "2023",
    tools: ["Photoshop"],
    role: "廣告視覺設計",
    concept: "以城市移動與品牌節奏為主題的系列廣告視覺。",
    image: gogoroSeries[0],
    series: gogoroSeries
  },
  {
    id: "layout-series",
    title: "排版設計系列",
    category: "Layout / Typography",
    year: "2023-2024",
    tools: ["Photoshop"],
    role: "排版 / 編輯設計",
    concept: "整理不同題材與閱讀節奏的排版設計練習。",
    image: layoutSeries[2],
    series: layoutSeries
  },
  {
    id: "illustration-series",
    title: "插畫練習系列",
    category: "Illustration",
    year: "2023-2024",
    tools: ["Photoshop"],
    role: "插畫",
    concept: "以角色、色彩與日常觀察發展的插畫練習。",
    image: illustrationSeries[1],
    series: illustrationSeries
  },
  {
    id: "photography-series",
    title: "攝影作品系列",
    category: "Photography",
    year: "2025",
    tools: ["Photography"],
    role: "攝影",
    concept: "以光線、街景與生活片段整理的攝影作品。",
    image: photographySeries[0],
    series: photographySeries
  },
  {
    id: "web-quiz",
    title: "心理測驗網頁視覺",
    category: "Web Design",
    year: "2026",
    tools: ["VS Code", "Photoshop"],
    role: "網頁視覺設計",
    concept: "將拖延心理測驗轉化為可互動的網頁視覺體驗。",
    image: delayWebImages[0],
    route: "/projects/delay-or-deliver-dungeon"
  }
];

export const findProjectByPath = (path: string) => projects.find((project) => project.route === path);
import { withBasePath } from "../lib/paths";
