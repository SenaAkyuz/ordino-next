import type { Metadata } from "next";
import {
  ServiceLandingView,
  landingMetadata,
  landingStaticParams,
  type LandingParams,
} from "@/components/landing/ServiceLandingView";

export const dynamicParams = false;

export function generateStaticParams() {
  return landingStaticParams("hizmetler");
}

export function generateMetadata({
  params,
}: {
  params: Promise<LandingParams>;
}): Promise<Metadata> {
  return landingMetadata(params, "hizmetler");
}

export default function ServiceLandingPage({
  params,
}: {
  params: Promise<LandingParams>;
}) {
  return <ServiceLandingView params={params} base="hizmetler" />;
}
