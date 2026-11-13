const GA_ID = 'G-82R52W276Z';

/**
 * Google Analytics 4 (gtag.js).
 *
 * 站点是 next export 的纯静态产物, 两个根布局 (zh/en) 各渲染一次, 所以抽成组件共用.
 * 直接输出 <head> 里的原始标签 (而不是 next/script), 保证 gtag.js 在首屏 HTML 中
 * 就开始异步加载, 不依赖 hydration.
 */
export function GoogleAnalytics() {
  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
      <script
        id="google-analytics"
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());

gtag('config', '${GA_ID}');`,
        }}
      />
    </>
  );
}
