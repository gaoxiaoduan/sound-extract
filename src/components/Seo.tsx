import { useEffect } from "react";
import { useTranslation } from "react-i18next";

const siteUrl = "https://audio.33338888.xyz";

const setMeta = (selector: string, attribute: "name" | "property", value: string) => {
  const element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${selector}"]`);
  if (element) element.content = value;
};

export const Seo = () => {
  const { i18n } = useTranslation();
  const isChinese = i18n.language.startsWith("zh");

  const copy = isChinese
    ? {
        title: "免费视频转 MP3｜本地安全提取音频 | Sound Extract",
        description: "免费将 MP4、MOV 等视频转换为 MP3。文件在浏览器本地处理，无需上传，支持拖拽和 128、192、320 kbps 音质选择。",
        faq: [
          {
            question: "如何把视频转换成 MP3？",
            answer: "将视频拖入上传区域或点击选择文件，选择 MP3 音质后点击“开始提取音频”。处理完成后可以试听并下载 MP3。",
          },
          {
            question: "Sound Extract 会上传我的视频吗？",
            answer: "不会。音频提取和 MP3 编码都在你的浏览器本地完成，视频内容不会发送到 Sound Extract 服务器。",
          },
          {
            question: "支持哪些视频格式？",
            answer: "工具接受浏览器识别为视频的文件，常见格式包括 MP4、MOV、AVI 和 MKV。实际可用格式取决于浏览器对该视频编码的支持。",
          },
          {
            question: "怎样选择 MP3 码率？",
            answer: "128 kbps 适合较小文件，192 kbps 适合日常使用，320 kbps 适合希望保留更多细节的场景。",
          },
        ],
      }
    : {
        title: "Free Video to MP3 Converter | Private, In-Browser | Sound Extract",
        description: "Convert MP4, MOV and other video files to MP3 for free. Files are processed locally in your browser with no upload, plus 128, 192 and 320 kbps quality options.",
        faq: [
          {
            question: "How do I convert a video to MP3?",
            answer: "Drop a video into the upload area or browse for a file, choose an MP3 bitrate, then select Extract Audio. You can preview and download the finished MP3.",
          },
          {
            question: "Does Sound Extract upload my video?",
            answer: "No. Audio extraction and MP3 encoding run locally in your browser. Your video is not sent to Sound Extract servers.",
          },
          {
            question: "Which video formats are supported?",
            answer: "The tool accepts files your browser recognizes as video, including common MP4, MOV, AVI and MKV files. Actual support depends on your browser's video codecs.",
          },
          {
            question: "Which MP3 bitrate should I choose?",
            answer: "Choose 128 kbps for a smaller file, 192 kbps for everyday listening, or 320 kbps when you want to preserve more audio detail.",
          },
        ],
      };

  useEffect(() => {
    document.documentElement.lang = isChinese ? "zh-CN" : "en";
    document.title = copy.title;
    setMeta("description", "name", copy.description);
    setMeta("og:title", "property", copy.title);
    setMeta("og:description", "property", copy.description);
    setMeta("twitter:title", "name", copy.title);
    setMeta("twitter:description", "name", copy.description);
  }, [copy.description, copy.title, isChinese]);

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Sound Extract",
      url: siteUrl,
      description: copy.description,
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires a modern browser with video and Web Worker support",
      isAccessibleForFree: true,
      inLanguage: isChinese ? "zh-CN" : "en",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      featureList: [
        "Local video to MP3 conversion",
        "No file upload required",
        "128, 192 and 320 kbps MP3 output",
        "Audio preview and download",
      ],
      sameAs: ["https://github.com/gaoxiaoduan/sound-extract"],
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: isChinese ? "如何将视频转换为 MP3" : "How to convert a video to MP3",
      description: copy.description,
      totalTime: "PT2M",
      tool: { "@type": "HowToTool", name: "Sound Extract" },
      step: [
        { "@type": "HowToStep", position: 1, name: isChinese ? "选择视频" : "Choose a video", text: copy.faq[0].answer },
        { "@type": "HowToStep", position: 2, name: isChinese ? "选择音质" : "Choose a bitrate", text: copy.faq[3].answer },
        { "@type": "HowToStep", position: 3, name: isChinese ? "提取并下载" : "Extract and download", text: isChinese ? "点击开始提取音频，处理完成后试听并下载 MP3。" : "Select Extract Audio, then preview and download the MP3 when processing finishes." },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: copy.faq.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ];

  return <script id="structured-data" type="application/ld+json">{JSON.stringify(structuredData)}</script>;
};
