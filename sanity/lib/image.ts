import { createImageUrlBuilder } from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url";

import { dataset, projectId } from "../env";

const builder = createImageUrlBuilder({ projectId, dataset });

// Build optimized image URLs from Sanity image references (respects hotspot/crop).
export const urlFor = (source: SanityImageSource) => builder.image(source);
