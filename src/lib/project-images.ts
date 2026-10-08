// Distinct documentary photographs for the Projects pages. Each image is used once.
import newDealConference from "@/assets/proj/new-deal-conference.jpg";
import hamarWeyne from "@/assets/proj/hamar-weyne.jpg";
import garoweWorkshop from "@/assets/proj/garowe-workshop.jpg";
import mogadishuHarbour from "@/assets/proj/mogadishu-harbour.jpg";
import bakaaraMarketA from "@/assets/proj/bakaara-market-a.jpg";
import garoweVisit from "@/assets/proj/garowe-visit.jpg";
import baidoaClinic from "@/assets/proj/baidoa-clinic.jpg";
import kismayoStorefront from "@/assets/proj/kismayo-storefront.jpg";
import socioEconomic from "@/assets/proj/socio-economic.jpg";
import garoweOverview from "@/assets/proj/garowe-overview.jpg";
import beletweyneMarket from "@/assets/proj/beletweyne-market.jpg";
import berberaPort from "@/assets/proj/berbera-port.jpg";
import mogadishuPreparations from "@/assets/proj/mogadishu-preparations.jpg";
import kismayoStreet from "@/assets/proj/kismayo-street.jpg";
import shopOwner from "@/assets/proj/shop-owner.jpg";
import liidoBeach from "@/assets/proj/liido-beach.jpg";
import baidoaLivestock from "@/assets/proj/baidoa-livestock.jpg";
import mogadishuMarketA from "@/assets/proj/mogadishu-market-a.jpg";
import somaliaFishing from "@/assets/proj/somalia-fishing.jpg";
import berberaPortNew from "@/assets/proj/berbera-port-new.jpg";
import mogadishuConference from "@/assets/proj/mogadishu-conference.jpg";
import kismayoTown from "@/assets/proj/kismayo-town.jpg";
import wellHandover from "@/assets/proj/well-handover.jpg";
import mogadishuMarketB from "@/assets/proj/mogadishu-market-b.jpg";
import baidoaCamels from "@/assets/proj/baidoa-camels.jpg";
import kismayoDailyLife from "@/assets/proj/kismayo-daily-life.jpg";
import bakaaraMarketB from "@/assets/proj/bakaara-market-b.jpg";
import mogadishuBeach from "@/assets/proj/mogadishu-beach.jpg";
import mogadishuConferenceB from "@/assets/proj/mogadishu-conference-b.jpg";
import shopOwnerB from "@/assets/proj/shop-owner-b.jpg";
import beletweyneMarketB from "@/assets/proj/beletweyne-market-b.jpg";
import mogadishuConferenceC from "@/assets/proj/mogadishu-conference-c.jpg";
import bakaaraMarketC from "@/assets/proj/bakaara-market-c.jpg";
import berberaQuay from "@/assets/proj/berbera-quay.jpg";

export type Photo = { src: string; alt: string };

export const photos: Record<string, Photo> = {
  "new-deal-conference": { src: newDealConference, alt: "A development partners conference on Somalia" },
  "hamar-weyne": { src: hamarWeyne, alt: "Hamar Weyne market in Mogadishu" },
  "garowe-workshop": { src: garoweWorkshop, alt: "A training workshop in Garowe, Somalia" },
  "mogadishu-harbour": { src: mogadishuHarbour, alt: "Mogadishu fishing harbour" },
  "bakaara-market-a": { src: bakaaraMarketA, alt: "Traders at Bakaara Market in Mogadishu" },
  "garowe-visit": { src: garoweVisit, alt: "Officials meeting in Garowe, Puntland" },
  "baidoa-clinic": { src: baidoaClinic, alt: "A health centre in Baidoa, Somalia" },
  "kismayo-storefront": { src: kismayoStorefront, alt: "Shopfronts along a street in Kismayo" },
  "socio-economic": { src: socioEconomic, alt: "Local economic activity in Somalia" },
  "garowe-overview": { src: garoweOverview, alt: "Overview of Garowe, Puntland" },
  "beletweyne-market": { src: beletweyneMarket, alt: "Animal market in Beletweyne, Somalia" },
  "berbera-port": { src: berberaPort, alt: "Berbera port on the Gulf of Aden" },
  "mogadishu-preparations": { src: mogadishuPreparations, alt: "Preparations at a Mogadishu marketplace" },
  "kismayo-street": { src: kismayoStreet, alt: "A street in Kismayo, Somalia" },
  "shop-owner": { src: shopOwner, alt: "A shop owner at her business in Somalia" },
  "liido-beach": { src: liidoBeach, alt: "Liido Beach in Mogadishu" },
  "baidoa-livestock": { src: baidoaLivestock, alt: "Livestock market in Baidoa, Somalia" },
  "mogadishu-market-a": { src: mogadishuMarketA, alt: "A busy market street in Mogadishu" },
  "somalia-fishing": { src: somaliaFishing, alt: "Fishermen at work on the Somali coast" },
  "berbera-port-new": { src: berberaPortNew, alt: "Container terminal at Berbera port" },
  "mogadishu-conference": { src: mogadishuConference, alt: "A conference session in Mogadishu" },
  "kismayo-town": { src: kismayoTown, alt: "View across Kismayo, Somalia" },
  "well-handover": { src: wellHandover, alt: "Community handover ceremony for a new water well in Somalia" },
  "mogadishu-market-b": { src: mogadishuMarketB, alt: "Shoppers at a market in Mogadishu" },
  "baidoa-camels": { src: baidoaCamels, alt: "Camels on the outskirts of Baidoa" },
  "kismayo-daily-life": { src: kismayoDailyLife, alt: "Daily life on the streets of Kismayo" },
  "bakaara-market-b": { src: bakaaraMarketB, alt: "Stalls at Bakaara Market in Mogadishu" },
  "mogadishu-beach": { src: mogadishuBeach, alt: "The shoreline at Mogadishu" },
  "mogadishu-conference-b": { src: mogadishuConferenceB, alt: "Delegates at a conference in Mogadishu" },
  "shop-owner-b": { src: shopOwnerB, alt: "A small business owner in Somalia" },
  "beletweyne-market-b": { src: beletweyneMarketB, alt: "Traders at the animal market in Beletweyne" },
  "mogadishu-conference-c": { src: mogadishuConferenceC, alt: "Participants at a meeting in Mogadishu" },
  "bakaara-market-c": { src: bakaaraMarketC, alt: "Goods on sale at Bakaara Market in Mogadishu" },
  "berbera-quay": { src: berberaQuay, alt: "Quayside at Berbera port" },
};

export const p = (slug: string): Photo => photos[slug]!;
