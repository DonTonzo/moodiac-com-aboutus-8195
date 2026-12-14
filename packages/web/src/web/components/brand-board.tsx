import { useLanguage } from './language';
import { ArrowUpRight } from "./studio";

export function BrandBoard({
  name,
  image,
  alt,
  children,
}: {
  name: string;
  image: string;
  alt: string;
  children: React.ReactNode;
}) {
  const { t } = useLanguage();
  return (
    <figure className="brand-board">
      <img src={`/images/brand/${image}.webp`} alt={alt} width={1536} height={1024} loading="lazy" />
      <figcaption>
        <p>{children}</p>
        <a
          className="text-link"
          href={`/images/brand/${image}.webp`}
          target="_blank"
          rel="noopener noreferrer"
        >{t('View {name} board full size', { name })}<span className="sr-only">{t("(opens in a new tab)")}</span>
          <ArrowUpRight size={16} />
        </a>
      </figcaption>
    </figure>
  );
}