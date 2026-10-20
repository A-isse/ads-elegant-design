// The ten photographs uploaded directly by the ADS site owner.
import i1 from "@/assets/projects-uploaded/ads-owner-project-1.jpg.asset.json";
import i2 from "@/assets/projects-uploaded/ads-owner-project-2.jpg.asset.json";
import i3 from "@/assets/projects-uploaded/ads-owner-project-3.jpg.asset.json";
import i4 from "@/assets/projects-uploaded/ads-owner-project-4.jpg.asset.json";
import i5 from "@/assets/projects-uploaded/ads-owner-project-5.jpg.asset.json";
import i6 from "@/assets/projects-uploaded/ads-owner-project-6.jpg.asset.json";
import i7 from "@/assets/projects-uploaded/ads-owner-project-7.jpg.asset.json";
import i8 from "@/assets/projects-uploaded/ads-owner-project-8.jpg.asset.json";
import i9 from "@/assets/projects-uploaded/ads-owner-project-9.jpg.asset.json";
import i10 from "@/assets/projects-uploaded/ads-owner-project-10.jpg.asset.json";
import slmp from "@/assets/projects-named/slmp.jpg.asset.json";
import slmp2 from "@/assets/projects-named/slmp2.jpg.asset.json";
import mep from "@/assets/projects-named/mep.jpg.asset.json";
import mep2 from "@/assets/projects-named/mep2.jpg.asset.json";
import spss from "@/assets/projects-named/spss.jpg.asset.json";
import spss1 from "@/assets/projects-named/spss1.jpg.asset.json";
import spss2 from "@/assets/projects-named/spss_2.jpg.asset.json";
import spss3 from "@/assets/projects-named/spss_3.jpg.asset.json";
import spss4 from "@/assets/projects-named/spss_4.jpg.asset.json";
import spss5 from "@/assets/projects-named/spss_5.jpg.asset.json";

export type Photo = { src: string; alt: string };

const ORIGIN = "https://ads-elegant-showcase.lovable.app";
const abs = (url: string) => new URL(url, ORIGIN).href;

// An absolute asset-serving origin keeps these pointers usable on Vercel too.
const list: Photo[] = [
  { src: i1.url, alt: "Community members gathering for a field verification visit" },
  { src: i2.url, alt: "Stakeholder consultation meeting" },
  { src: i3.url, alt: "Workshop session with flipcharts and facilitators" },
  { src: i4.url, alt: "Women at a vocational tailoring training" },
  { src: i5.url, alt: "Training on USAID data quality standards" },
  { src: i6.url, alt: "Participants at a USAID Somalia programme workshop" },
  { src: i7.url, alt: "Group discussion with community participants" },
  { src: i8.url, alt: "Community members assembled during a field visit" },
  { src: i9.url, alt: "Participants in a large conference hall" },
  { src: i10.url, alt: "Workshop participants reviewing a presentation and data on laptops" },
].map((photo) => ({ ...photo, src: new URL(photo.src, "https://ads-elegant-showcase.lovable.app").href }));

/** Owner-uploaded photo by its number (1–10). */
export function d(n: number): Photo {
  const photo = list[n - 1];
  if (!photo) throw new Error(`Unknown ADS project photo: ${n}`);
  return photo;
}
