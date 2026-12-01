import dtssImage from "@/utils/dtss-image";

const range = (count) => Array.from({ length: count }, (_, index) => String(index + 1).padStart(2, "0"));

export const galleryPage = {
  eyebrow: "Media",
  title: "Gallery.",
  description: "Annual meets, sales conferences, foundation-day celebrations and industry partnerships across the years.",
  banner: dtssImage("img/gallery--banner.jpg"),
};

export const galleryYears = [
  {
    year: "2025",
    label: "2025",
    images: range(37).map((n) => ({ src: dtssImage(`img/gallery/2025/${n}.jpg`), alt: `DTSS gallery 2025 — ${n}` })),
  },
  {
    year: "2023",
    label: "2023",
    images: [
      ...range(8).map((n) => ({ src: dtssImage(`img/gallery/hy/${n}.jpg`), alt: `DTSS half-yearly meet 2023 — ${n}` })),
      ...range(6).map((n) => ({ src: dtssImage(`img/gallery/foundation/${n}.jpg`), alt: `DTSS foundation day 2023 — ${n}` })),
    ],
  },
  {
    year: "2019",
    label: "2019",
    images: [
      { src: dtssImage("img/gallery/2019-March-Annual-Meet/Half-yearly-meet-of-DTSS-1.jpg"), alt: "Half-yearly meet of DTSS, March 2019" },
      { src: dtssImage("img/gallery/2019-March-Sales-Conference-March-2019/sales-Conference-of-DTSS.jpg"), alt: "Sales conference of DTSS, March 2019" },
      { src: dtssImage("img/gallery/2019-October-Half-Yearly-Meet-H1/group-Pic.jpg"), alt: "Half-yearly meet H1, October 2019" },
      { src: dtssImage("img/gallery/2019-Summit-&-Conference/new-age.jpg"), alt: "New-age summit and conference 2019" },
      { src: dtssImage("img/gallery/Industry-Partnerships-&-Initiatives/partnering-1.jpg"), alt: "Industry partnerships and initiatives" },
    ],
  },
];

export const samparkPage = {
  eyebrow: "Media",
  title: "Sampark.",
  description: "Our quarterly newsletter — people, sites, awards and what the DTSS family has been up to.",
  banner: dtssImage("img/about-us-banner.jpg"),
};

export const samparkIssues = [
  {
    title: "Sampark Q1 26-27",
    year: "2026-27",
    cover: dtssImage("img/sampark/SAMPARK_Q1FY27.png"),
    file: dtssImage("img/sampark/SAMPARK_Q1FY27.pdf"),
  },
  {
    title: "Sampark Q4 25-26",
    year: "2025-26",
    cover: dtssImage("img/sampark/Sampark.jpeg"),
    file: dtssImage("img/sampark/Sampark 4.0.pdf"),
  },
  {
    title: "Sampark Q3 25-26",
    year: "2025-26",
    cover: dtssImage("img/sampark/sampark cover page.jpeg"),
    file: dtssImage("img/sampark/Sampark 3.0.pdf"),
  },
  {
    title: "Sampark Q2 25-26",
    year: "2025-26",
    cover: dtssImage("img/sampark/sampark magazine v5 Fn.jpg"),
    file: dtssImage("img/sampark/sampark2526.pdf"),
  },
  {
    title: "Sampark Q3 21-22",
    year: "2021-22",
    cover: dtssImage("img/sampark/2022-q3-21-22.jpg"),
    file: dtssImage("img/sampark/Newsletter-07-02-22-Final.pdf"),
  },
];
