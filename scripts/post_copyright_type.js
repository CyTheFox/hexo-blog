'use strict';

/*
 * 支持文章 front-matter 的 copyright_type 字段（original / reprint，或 原创 / 转载）。
 * 主题 hexo-theme-anzhiyu 原生仅以 `page.copyright_author && page.copyright_author !== config.author`
 * 判定转载/原创，导致多人署名的原创文章全被标成「转载」。
 * 当文章显式配置了 copyright_type 时，据此覆盖文章顶部与底部版权块的原创/转载标识。
 */

hexo.extend.filter.register('after_render:html', function (str, data) {
  const page = data && data.page;
  if (!page || page.layout !== 'post') return str;

  const raw = page.copyright_type;
  if (raw === undefined || raw === null || String(raw).trim() === '') return str;

  const val = String(raw).trim().toLowerCase();
  const isOriginal = (val === 'original' || val === '原创' || val === 'true');
  const isReprint = (val === 'reprint' || val === '转载' || val === 'false');
  if (!isOriginal && !isReprint) return str;

  if (isOriginal) {
    str = str.replace(
      /<a class="post-meta-original">转载<\/a>/g,
      '<a class="post-meta-original">原创</a>'
    );
    str = str.replace(
      /<a class="post-copyright__reprint" title="该文章为转载文章，注意版权协议"([^>]*)>转载<\/a>/g,
      '<a class="post-copyright__original" title="该文章为原创文章，注意版权协议"$1>原创</a>'
    );
  } else {
    str = str.replace(
      /<a class="post-meta-original">原创<\/a>/g,
      '<a class="post-meta-original">转载</a>'
    );
    str = str.replace(
      /<a class="post-copyright__original" title="该文章为原创文章，注意版权协议"([^>]*)>原创<\/a>/g,
      '<a class="post-copyright__reprint" title="该文章为转载文章，注意版权协议"$1>转载</a>'
    );
  }

  return str;
});
