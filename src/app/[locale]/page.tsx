import { setRequestLocale } from "next-intl/server";
import { ContactToolbar } from "@/components/layout/contact-toolbar";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { About } from "@/components/sections/about";
import { BanaHills } from "@/components/sections/bana-hills";
import { BookingWidget } from "@/components/sections/booking-widget";
import { LocationHighlights } from "@/components/sections/location-highlights";
import { Combos } from "@/components/sections/combos";
import { Contact } from "@/components/sections/contact";
import { Explore } from "@/components/sections/explore";
import { Hero } from "@/components/sections/hero";
import { Motorbikes } from "@/components/sections/motorbikes";
import { Reviews } from "@/components/sections/reviews";
import { Rooms } from "@/components/sections/rooms";
import { BookingDialog } from "@/features/booking/booking-dialog";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <BookingWidget />
        <LocationHighlights />
        <About />
        <Rooms />
        <Motorbikes />
        <BanaHills />
        <Combos />
        <Explore />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <ContactToolbar />
      <BookingDialog />
    </>
  );
}
