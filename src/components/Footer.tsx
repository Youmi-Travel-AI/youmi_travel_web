import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("footer");

  const footerLinks = [
    {
      title: t("product"),
      links: [t("features"), t("downloadApp")],
    },
    {
      title: t("legal"),
      links: [t("privacy"), t("terms")],
    },
  ];
  return (
    <footer className="bg-[hsl(210,20%,95%)] px-8 md:px-16 lg:px-24 pt-16 pb-10">
      <div className="max-w-7xl mx-auto">
        {/* Top */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <img src="/assets/icons/logo_black.svg" alt="Youmi" className="h-8 w-auto" />
            <p className="text-black/40 text-sm mt-3 max-w-xs leading-relaxed">
              {t("description")}
            </p>
          </div>

          {/* Link columns */}
          {footerLinks.map((col) => (
            <div key={col.title}>
              <p className="text-black/50 text-sm font-medium mb-4">
                {col.title}
              </p>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-black/40 text-sm hover:text-black transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-black/10 mt-14 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-black/30 text-xs">
            {t("copyright")}
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-black/30 text-xs hover:text-black/60 transition-colors">
              {t("privacy")}
            </a>
            <a href="#" className="text-black/30 text-xs hover:text-black/60 transition-colors">
              {t("terms")}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
