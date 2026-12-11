import { imageSource } from "@/lib/image";
import type { ImageSource } from "@/lib/types";

type LogoSet = { dark: ImageSource; light: ImageSource };

/**
 * Calligraphic wordmarks. `dark` sits on the wall/cream surfaces, `light` on
 * ink. Intrinsic sizes are read from the trimmed transparent PNGs.
 */
export const logo: Record<"ar" | "en", LogoSet> = {
  ar: {
    dark: imageSource("/brand/zahra-ar.png", {
      ar: "شعار زهرة الخليفة",
      en: "Zahra Al Khalifa wordmark",
    }),
    light: imageSource("/brand/zahra-ar-light.png", {
      ar: "شعار زهرة الخليفة",
      en: "Zahra Al Khalifa wordmark",
    }),
  },
  en: {
    dark: imageSource("/brand/zahra-en.png", {
      ar: "شعار زهرة الخليفة",
      en: "Zahra Al Khalifa wordmark",
    }),
    light: imageSource("/brand/zahra-en-light.png", {
      ar: "شعار زهرة الخليفة",
      en: "Zahra Al Khalifa wordmark",
    }),
  },
};

/** Circular hero portrait with the artist's illustrated self. */
export const heroAvatar = imageSource("/artist/hero-avatar.jpg", {
  ar: "زهرة الخليفة مبتسمة بجانب رسم كرتوني لها",
  en: "Zahra Al Khalifa smiling beside an illustrated portrait of herself",
});
