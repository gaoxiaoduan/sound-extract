import { ChangeEvent, DragEvent, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { messageApi } from "../components";
import { extractAudioFromVideo } from "../utils/audioExtractor";

type Bitrate = "128k" | "192k" | "320k";

const UploadCube = () => (
  <svg viewBox="0 0 180 170" aria-hidden="true" className="upload-cube">
    <defs>
      <linearGradient id="cube-top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f5f5f5" stopOpacity=".42" /><stop offset="1" stopColor="#777" stopOpacity=".08" /></linearGradient>
      <linearGradient id="cube-left" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d8d8d8" stopOpacity=".27" /><stop offset="1" stopColor="#333" stopOpacity=".16" /></linearGradient>
      <linearGradient id="cube-right" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#aaa" stopOpacity=".2" /><stop offset="1" stopColor="#111" stopOpacity=".6" /></linearGradient>
      <filter id="cube-glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="8" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    </defs>
    <ellipse cx="90" cy="153" rx="48" ry="8" fill="#fff" opacity=".15" filter="url(#cube-glow)" />
    <g className="cube-art" filter="url(#cube-glow)">
      <path d="M90 18 143 49 90 80 37 49Z" fill="url(#cube-top)" stroke="#e9e9e9" strokeOpacity=".75" />
      <path d="M37 49 90 80v65l-53-31Z" fill="url(#cube-left)" stroke="#e9e9e9" strokeOpacity=".7" />
      <path d="M143 49 90 80v65l53-31Z" fill="url(#cube-right)" stroke="#e9e9e9" strokeOpacity=".7" />
      <path d="M90 31 126 52 90 72 54 52Z" fill="none" stroke="#fff" strokeOpacity=".22" />
      <path d="M51 58 90 81v49" fill="none" stroke="#fff" strokeOpacity=".16" />
      <path d="M129 58 90 81v49" fill="none" stroke="#fff" strokeOpacity=".1" />
      <g className="cube-signal" transform="translate(61 84)">
        <path d="M5 31h5V21h5v-8h5v16h5V8h5v21h5V16h5v10h5v5" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5 37h40" fill="none" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeOpacity=".55" />
      </g>
    </g>
  </svg>
);

const VideoGlyph = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="video-glyph"><path d="m15 10 5-2v8l-5-2" /><rect x="3" y="6" width="12" height="12" rx="2" /><path d="m8 10 3 2-3 2z" /></svg>
);

const DownloadGlyph = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="button-glyph"><path d="M12 3v12m0 0 5-5m-5 5-5-5" /><path d="M5 21h14" /></svg>
);

const formatSize = (bytes: number) => {
  if (bytes === 0) return "0 Bytes";
  const units = ["Bytes", "KB", "MB", "GB"];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${parseFloat((bytes / 1024 ** index).toFixed(2))} ${units[index]}`;
};

export const Mp4ToMp3 = () => {
  const { t } = useTranslation();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const fileRef = useRef<File | null>(null);
  const resultFileNameRef = useRef("");
  const [file, setFile] = useState<File | null>(null);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [currentProgress, setCurrentProgress] = useState(0);
  const [isConverting, setIsConverting] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [bitrate, setBitrate] = useState<Bitrate>("192k");

  const handleFile = (nextFile: File) => {
    if (!nextFile.type.startsWith("video/")) {
      messageApi.error(`${t("error")}: Please upload a valid video file.`);
      return;
    }
    fileRef.current = nextFile;
    resultFileNameRef.current = nextFile.name.replace(/\.[^.]+$/, ".mp3");
    setFile(nextFile);
    setDownloadUrl(null);
    setCurrentProgress(0);
  };

  const clearFile = () => {
    if (downloadUrl) URL.revokeObjectURL(downloadUrl);
    fileRef.current = null;
    setFile(null);
    setDownloadUrl(null);
    setCurrentProgress(0);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleConvert = async () => {
    const sourceFile = fileRef.current;
    if (!sourceFile) return;
    setIsConverting(true);
    setDownloadUrl(null);
    setCurrentProgress(0);
    try {
      const mp3Blob = await extractAudioFromVideo(sourceFile, { bitrate, onProgress: setCurrentProgress });
      setDownloadUrl(URL.createObjectURL(mp3Blob));
      setCurrentProgress(100);
    } catch (error) {
      console.error(error);
      setCurrentProgress(0);
      messageApi.error(`${t("error")}${error instanceof Error && error.message ? `: ${error.message}` : ""}`);
    } finally {
      setIsConverting(false);
    }
  };

  const handleDownload = () => {
    if (!downloadUrl) return;
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = resultFileNameRef.current;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragOver(false);
    const droppedFile = event.dataTransfer.files[0];
    if (droppedFile) handleFile(droppedFile);
  };

  const onInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) handleFile(selectedFile);
  };

  return (
    <main className="workspace animate-fade-in">
      <section className="hero" aria-labelledby="page-title">
        <div className="eyebrow"><span className="status-dot" /> LOCAL MEDIA TOOL</div>
        <h1 id="page-title">{t("title")}</h1>
        <p>{t("subtitle")}</p>
      </section>
      <section className={`extractor-card ${isDragOver ? "is-dragging" : ""}`} aria-label="Audio extraction workspace">
        {!file ? (
          <div className="upload-zone" onDragOver={(event) => { event.preventDefault(); setIsDragOver(true); }} onDragLeave={() => setIsDragOver(false)} onDrop={onDrop} onClick={() => fileInputRef.current?.click()} role="button" tabIndex={0} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " " ) fileInputRef.current?.click(); }}>
            <input ref={fileInputRef} className="sr-only" type="file" accept="video/*" onChange={onInputChange} />
            <div className="cube-stage" aria-hidden="true"><UploadCube /></div>
            <div className="upload-copy"><strong>{isDragOver ? t("drag_active") : t("drag_instructions")}</strong><span>{t("support_formats")}</span></div>
          </div>
        ) : (
          <div className="selected-workflow">
            <div className="file-row"><div className="file-icon"><VideoGlyph /></div><div className="file-details"><strong title={file.name}>{file.name}</strong><span>{formatSize(file.size)} · MP4 video</span></div>{!isConverting && !downloadUrl && <button className="quiet-button" onClick={clearFile} aria-label={t("reset")}>Remove</button>}</div>
            {!downloadUrl && !isConverting && <div className="bitrate-section"><div className="section-label"><span>{t("bitrate")}</span><span className="section-hint">MP3</span></div><div className="bitrate-options" role="radiogroup" aria-label={t("bitrate")}>{(["128k", "192k", "320k"] as Bitrate[]).map((value) => <button key={value} className={`bitrate-option ${bitrate === value ? "is-selected" : ""}`} onClick={() => setBitrate(value)} role="radio" aria-checked={bitrate === value}><strong>{value.replace("k", "")}</strong><span>kbps</span></button>)}</div></div>}
            {isConverting && <div className="progress-panel" aria-live="polite"><div className="progress-heading"><span>{t("converting")}</span><strong>{currentProgress}%</strong></div><div className="progress-track"><span style={{ width: `${currentProgress}%` }} /></div><div className="waveform" aria-hidden="true">{[1, 2, 3, 4, 5, 6, 7].map((bar) => <i key={bar} />)}</div></div>}
            {downloadUrl && <div className="audio-preview"><div className="section-label"><span>Preview extracted audio</span><span className="success-label">READY</span></div><audio controls src={downloadUrl} /><button className="quiet-button" onClick={clearFile}>↺ {t("reset")}</button></div>}
            <button className={`primary-button ${downloadUrl ? "is-success" : ""}`} onClick={downloadUrl ? handleDownload : handleConvert} disabled={isConverting}>{downloadUrl ? <><DownloadGlyph />{t("download")}</> : isConverting ? t("converting") : t("start")}</button>
          </div>
        )}
      </section>
      <div className="privacy-note"><span className="lock-icon">⌁</span>{t("privacy_note")}</div>
      <div className="workflow-meta"><span>Runs in your browser</span><span className="meta-divider" /><span>No upload required</span></div>
      <section className="seo-content" aria-labelledby="how-it-works">
        <div className="seo-section-heading">
          <span className="eyebrow seo-eyebrow">{t("guide_label")}</span>
          <h2 id="how-it-works">{t("guide_title")}</h2>
          <p>{t("guide_description")}</p>
        </div>
        <div className="steps-grid">
          {[1, 2, 3].map((step) => (
            <article className="step-card" key={step}>
              <span className="step-number">0{step}</span>
              <h3>{t(`step_${step}_title`)}</h3>
              <p>{t(`step_${step}_description`)}</p>
            </article>
          ))}
        </div>
        <div className="faq-section">
          <h2>{t("faq_title")}</h2>
          <div className="faq-list">
            {[1, 2, 3, 4].map((item) => (
              <details key={item}>
                <summary>{t(`faq_${item}_question`)}</summary>
                <p>{t(`faq_${item}_answer`)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
