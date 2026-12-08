import { Button } from "@/components/ui/button";
import coffeeImage from "@/public/coffee_image.png";
import { useTranslations } from "next-intl";


export default function Banner() {
  const t = useTranslations("HomePage.hero");
  return (
    <section
      id="home"
      className="relative flex h-screen items-center bg-cover bg-center"
      style={{ backgroundImage: `url(${coffeeImage.src})` }}
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/overlay.png')" }}
      />
      <div className="relative z-10 px-10 text-white md:px-[10%]">
        <p className="font-playfair text-xl md:text-2xl">{t("subtitle")}</p>
        <h1 className="font-script text-8xl leading-tight md:text-9xl">{t("title")}</h1>
        <p className="mb-8 max-w-md font-playfair text-sm text-white/90 md:text-base">
          {t("description")}
        </p>
        <Button href="#menu">{t("button")}</Button>
      </div>
    </section>
  );
}
