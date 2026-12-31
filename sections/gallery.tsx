import { useTranslations } from "next-intl";
import { GalleryGrid } from "@/components/ui/gallery-grid";
import { galleryCategories, galleryData } from "@/data/gallery";

export const Gallery = () => {
  const t = useTranslations("gallery");

  const items = galleryData.map((item) => {
    const caption = t(`galleryItems.${item.title}`);
    return {
      ...item,
      caption,
      openLabel: t(item.type === "video" ? "play" : "open", { title: caption }),
    };
  });

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section bg-plaster">
      <div className="page">
        <h2 id="gallery-title" className="title text-navy">
          {t("title")}
        </h2>
        <p className="lead mb-8 mt-4 text-muted">{t("lead")}</p>
        <GalleryGrid
          items={items}
          categories={galleryCategories.map((id) => ({ id, label: t(`categories.${id}`) }))}
          labels={{
            filter: t("filter"),
            close: t("close"),
            previous: t("previous"),
            next: t("next"),
            error: t("error"),
          }}
        />
      </div>
    </section>
  );
};
