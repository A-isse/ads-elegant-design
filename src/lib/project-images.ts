// Distinct documentary photographs for the Projects pages. Each image is used once.
export type Photo = { src: string; alt: string };

import newDealConference from "@/assets/proj/new-deal-conference.jpg.asset.json";
import hamarWeyne from "@/assets/proj/hamar-weyne.jpg.asset.json";
import garoweWorkshop from "@/assets/proj/garowe-workshop.jpg.asset.json";
import mogadishuHarbour from "@/assets/proj/mogadishu-harbour.jpg.asset.json";
import bakaaraMarketA from "@/assets/proj/bakaara-market-a.jpg.asset.json";
import garoweVisit from "@/assets/proj/garowe-visit.jpg.asset.json";
import baidoaClinic from "@/assets/proj/baidoa-clinic.jpg.asset.json";
import kismayoStorefront from "@/assets/proj/kismayo-storefront.jpg.asset.json";
import socioEconomic from "@/assets/proj/socio-economic.jpg.asset.json";
import garoweOverview from "@/assets/proj/garowe-overview.jpg.asset.json";
import beletweyneMarket from "@/assets/proj/beletweyne-market.jpg.asset.json";
import berberaPort from "@/assets/proj/berbera-port.jpg.asset.json";
import mogadishuPreparations from "@/assets/proj/mogadishu-preparations.jpg.asset.json";
import kismayoStreet from "@/assets/proj/kismayo-street.jpg.asset.json";
import shopOwner from "@/assets/proj/shop-owner.jpg.asset.json";
import liidoBeach from "@/assets/proj/liido-beach.jpg.asset.json";
import baidoaLivestock from "@/assets/proj/baidoa-livestock.jpg.asset.json";
import mogadishuMarketA from "@/assets/proj/mogadishu-market-a.jpg.asset.json";
import somaliaFishing from "@/assets/proj/somalia-fishing.jpg.asset.json";
import berberaPortNew from "@/assets/proj/berbera-port-new.jpg.asset.json";
import mogadishuConference from "@/assets/proj/mogadishu-conference.jpg.asset.json";
import kismayoTown from "@/assets/proj/kismayo-town.jpg.asset.json";
import wellHandover from "@/assets/proj/well-handover.jpg.asset.json";
import mogadishuMarketB from "@/assets/proj/mogadishu-market-b.jpg.asset.json";
import baidoaCamels from "@/assets/proj/baidoa-camels.jpg.asset.json";
import kismayoDailyLife from "@/assets/proj/kismayo-daily-life.jpg.asset.json";
import bakaaraMarketB from "@/assets/proj/bakaara-market-b.jpg.asset.json";
import mogadishuBeach from "@/assets/proj/mogadishu-beach.jpg.asset.json";
import mogadishuConferenceB from "@/assets/proj/mogadishu-conference-b.jpg.asset.json";
import shopOwnerB from "@/assets/proj/shop-owner-b.jpg.asset.json";
import beletweyneMarketB from "@/assets/proj/beletweyne-market-b.jpg.asset.json";
import mogadishuConferenceC from "@/assets/proj/mogadishu-conference-c.jpg.asset.json";
import bakaaraMarketC from "@/assets/proj/bakaara-market-c.jpg.asset.json";
import berberaQuay from "@/assets/proj/berbera-quay.jpg.asset.json";

export const photos: Record<string, Photo> = {
  "new-deal-conference": { src: newDealConference.url, alt: "A development partners conference on Somalia" },
  "hamar-weyne": { src: hamarWeyne.url, alt: "Hamar Weyne market in Mogadishu" },
  "garowe-workshop": { src: garoweWorkshop.url, alt: "A training workshop in Garowe, Somalia" },
  "mogadishu-harbour": { src: mogadishuHarbour.url, alt: "Mogadishu fishing harbour" },
  "bakaara-market-a": { src: bakaaraMarketA.url, alt: "Traders at Bakaara Market in Mogadishu" },
  "garowe-visit": { src: garoweVisit.url, alt: "Officials meeting in Garowe, Puntland" },
  "baidoa-clinic": { src: baidoaClinic.url, alt: "A health centre in Baidoa, Somalia" },
  "kismayo-storefront": { src: kismayoStorefront.url, alt: "Shopfronts along a street in Kismayo" },
  "socio-economic": { src: socioEconomic.url, alt: "Local economic activity in Somalia" },
  "garowe-overview": { src: garoweOverview.url, alt: "Overview of Garowe, Puntland" },
  "beletweyne-market": { src: beletweyneMarket.url, alt: "Animal market in Beletweyne, Somalia" },
  "berbera-port": { src: berberaPort.url, alt: "Berbera port on the Gulf of Aden" },
  "mogadishu-preparations": { src: mogadishuPreparations.url, alt: "Preparations at a Mogadishu marketplace" },
  "kismayo-street": { src: kismayoStreet.url, alt: "A street in Kismayo, Somalia" },
  "shop-owner": { src: shopOwner.url, alt: "A shop owner at her business in Somalia" },
  "liido-beach": { src: liidoBeach.url, alt: "Liido Beach in Mogadishu" },
  "baidoa-livestock": { src: baidoaLivestock.url, alt: "Livestock market in Baidoa, Somalia" },
  "mogadishu-market-a": { src: mogadishuMarketA.url, alt: "A busy market street in Mogadishu" },
  "somalia-fishing": { src: somaliaFishing.url, alt: "Fishermen at work on the Somali coast" },
  "berbera-port-new": { src: berberaPortNew.url, alt: "Container terminal at Berbera port" },
  "mogadishu-conference": { src: mogadishuConference.url, alt: "A conference session in Mogadishu" },
  "kismayo-town": { src: kismayoTown.url, alt: "View across Kismayo, Somalia" },
  "well-handover": { src: wellHandover.url, alt: "Community handover ceremony for a new water well in Somalia" },
  "mogadishu-market-b": { src: mogadishuMarketB.url, alt: "Shoppers at a market in Mogadishu" },
  "baidoa-camels": { src: baidoaCamels.url, alt: "Camels on the outskirts of Baidoa" },
  "kismayo-daily-life": { src: kismayoDailyLife.url, alt: "Daily life on the streets of Kismayo" },
  "bakaara-market-b": { src: bakaaraMarketB.url, alt: "Stalls at Bakaara Market in Mogadishu" },
  "mogadishu-beach": { src: mogadishuBeach.url, alt: "The shoreline at Mogadishu" },
  "mogadishu-conference-b": { src: mogadishuConferenceB.url, alt: "Delegates at a conference in Mogadishu" },
  "shop-owner-b": { src: shopOwnerB.url, alt: "A small business owner in Somalia" },
  "beletweyne-market-b": { src: beletweyneMarketB.url, alt: "Traders at the animal market in Beletweyne" },
  "mogadishu-conference-c": { src: mogadishuConferenceC.url, alt: "Participants at a meeting in Mogadishu" },
  "bakaara-market-c": { src: bakaaraMarketC.url, alt: "Goods on sale at Bakaara Market in Mogadishu" },
  "berbera-quay": { src: berberaQuay.url, alt: "Quayside at Berbera port" },
};

export const p = (slug: string): Photo => photos[slug]!;
