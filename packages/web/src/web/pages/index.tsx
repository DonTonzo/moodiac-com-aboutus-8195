import { useLanguage } from '../components/language';
import { usePing } from "../queries/ping";
import { useDesktop } from "../hooks/use-desktop";

function Index() {
  const { t } = useLanguage();
  const ping = usePing();
  const desktop = useDesktop();

  return (
    <div>
      <h1>{t("Welcome")}</h1>
      <p>{t("Platform:")}{desktop ? `Desktop (${desktop.platform})` : t("Web")}</p>
      <p>{t("API Status:")}{ping.isLoading ? t("Loading...") : ping.isError ? t("Error") : ping.data?.message}
      </p>
    </div>
  );
}

export default Index;
