import { imageSource } from "@/lib/image";
import type { ImageSource, Localized } from "@/lib/types";

/** Portrait shown on the About page. */
export const portrait = imageSource("/artist/zahra.jpeg", {
  ar: "بورتريه زهرة الخليفة بحجاب أبيض ونظارة دائرية",
  en: "Portrait of Zahra Al Khalifa in a white headscarf and round glasses",
});

export interface Certification {
  title: Localized<string>;
  image: ImageSource;
}

/** Certificates from exhibitions and training programmes, in the artist's order.
 *  Captions are read from the certificate photographs — confirm with the artist. */
export const certifications: Certification[] = [
  {
    title: {
      ar: "شهادة شكر وتقدير — معرض «سكتش»، جمعية الثقافة والفنون بالدمام",
      en: "Certificate of appreciation — “Sketch” exhibition, Saudi Society for Culture and Arts, Dammam",
    },
    image: imageSource("/artist/cert-1.jpeg", {
      ar: "شهادة شكر وتقدير من جمعية الثقافة والفنون بالدمام لزهرة الخليفة عن مشاركتها في معرض «سكتش».",
      en: "Certificate of appreciation from the Saudi Society for Culture and Arts, Dammam, to Zahra Al Khalifa for taking part in the “Sketch” exhibition.",
    }),
  },
  {
    title: {
      ar: "شهادة شكر وتقدير — جمعية العمران الخيرية للخدمات الإنسانية، دورة «المدرسة التعبيرية»",
      en: "Certificate of appreciation — Al-Omran Charity for Humanitarian Services, “The Expressionist School” course",
    },
    image: imageSource("/artist/cert-2.jpeg", {
      ar: "شهادة شكر وتقدير من جمعية العمران الخيرية للخدمات الإنسانية لزهرة الخليفة عن تقديم دورة «المدرسة التعبيرية».",
      en: "Certificate of appreciation from Al-Omran Charity for Humanitarian Services to Zahra Al Khalifa for delivering “The Expressionist School” course.",
    }),
  },
  {
    title: {
      ar: "شهادة شكر وتقدير — جمعية كفاءات الأحساء، برنامج «اكتسب مهنة فنية»",
      en: "Certificate of appreciation — Kafaat Al-Ahsa Association, “Gain an Artistic Profession” programme",
    },
    image: imageSource("/artist/cert-3.jpeg", {
      ar: "شهادة شكر وتقدير من جمعية كفاءات الأحساء لزهرة الخليفة عن تقديم برنامج «اكتسب مهنة فنية».",
      en: "Certificate of appreciation from Kafaat Al-Ahsa Association to Zahra Al Khalifa for delivering the “Gain an Artistic Profession” programme.",
    }),
  },
  {
    title: {
      ar: "شهادة مشاركة — معرض «إحساس ٢٠٢٦ | أنت مختلف»، جدة",
      en: "Certificate of participation — “Ihsas 2026 | You Are Different” exhibition, Jeddah",
    },
    image: imageSource("/artist/cert-4.jpeg", {
      ar: "شهادة مشاركة من إدارة معرض «إحساس ٢٠٢٦ | أنت مختلف» لزهرة الخليفة.",
      en: "Certificate of participation from the “Ihsas 2026 | You Are Different” exhibition to Zahra Al Khalifa.",
    }),
  },
];
