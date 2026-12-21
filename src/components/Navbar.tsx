import { useTranslation } from "react-i18next";
import { PhGithubLogoLight } from "../assets/svg/PhGithubLogoLight.tsx";

export const Navbar = () => {
  const { i18n } = useTranslation();
  const isChinese = i18n.language.startsWith("zh");

  const toggleLanguage = () => {
    const nextLang = i18n.language.startsWith("zh") ? "en" : "zh";
    i18n.changeLanguage(nextLang);
  };

  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="sound-extract home">
        <span className="brand-mark" aria-hidden="true"><span /></span>
        <span>sound-extract</span>
      </a>
      <nav className="nav-actions" aria-label="Site navigation">
        <button className="language-toggle" onClick={toggleLanguage} aria-label={isChinese ? "Switch to English" : "切换到中文"}>
          <span className={isChinese ? "is-active" : ""}>中文</span>
          <span className="toggle-divider">/</span>
          <span className={!isChinese ? "is-active" : ""}>EN</span>
        </button>
        <a className="icon-link" href="https://github.com/gaoxiaoduan/sound-extract" target="_blank" rel="noopener noreferrer" aria-label="Open GitHub repository">
          <PhGithubLogoLight className="github-icon" />
        </a>
      </nav>
    </header>
  );
};
