import { ogImage, ogSize } from "@/lib/og";

export const alt = "HireBridge360: Bridging Great Talent with Great Opportunities.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    eyebrow: "Technology Recruitment & Executive Search",
    title: "Great People Build Great Businesses. We Help You Find Them.",
  });
}
