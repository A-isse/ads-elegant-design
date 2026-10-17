// ADS's own field and workshop photographs, supplied in the Projects Description document.
import i1 from "@/assets/docs/ads-project-1.jpg.asset.json";
import i2 from "@/assets/docs/ads-project-2.jpg.asset.json";
import i3 from "@/assets/docs/ads-project-3.jpg.asset.json";
import i4 from "@/assets/docs/ads-project-4.jpg.asset.json";
import i5 from "@/assets/docs/ads-project-5.jpg.asset.json";
import i6 from "@/assets/docs/ads-project-6.jpg.asset.json";
import i7 from "@/assets/docs/ads-project-7.jpg.asset.json";
import i8 from "@/assets/docs/ads-project-8.jpg.asset.json";
import i9 from "@/assets/docs/ads-project-9.jpg.asset.json";
import i10 from "@/assets/docs/ads-project-10.jpg.asset.json";
import i11 from "@/assets/docs/ads-project-11.jpg.asset.json";
import i12 from "@/assets/docs/ads-project-12.jpg.asset.json";
import i13 from "@/assets/docs/ads-project-13.jpg.asset.json";

export type Photo = { src: string; alt: string };

const list: Photo[] = [
  { src: i1.url, alt: "Community members gathering for a field verification visit" },
  { src: i2.url, alt: "Stakeholder consultation meeting" },
  { src: i3.url, alt: "Workshop session with flipcharts and facilitators" },
  { src: i4.url, alt: "Women at a vocational tailoring training" },
  { src: i5.url, alt: "Training on USAID data quality standards" },
  { src: i6.url, alt: "Somalia Program Support Services induction workshop in Hargeisa" },
  { src: i7.url, alt: "Group discussion with community participants" },
  { src: i8.url, alt: "Community members assembled during a field visit" },
  { src: i9.url, alt: "Participants in a large conference hall" },
  { src: i10.url, alt: "Monitoring team reviewing data on laptops" },
  { src: i11.url, alt: "Field monitors and facilitators after a training" },
  { src: i12.url, alt: "Training room with participants and presenter" },
  { src: i13.url, alt: "SPSS technical approach session on monitoring and verification" },
];

/** Document photo by its number (1–13). */
export const d = (n: number): Photo => list[n - 1]!;
