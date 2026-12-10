const libs = {
  portal: require('/lib/xp/portal'),
  content: require('/lib/xp/content'),
  enums: require('/lib/enums'),
  utils: require('/lib/utils')
};

exports.get = (req) => {
  const siteConfig = libs.portal.getSiteConfig();
  const imageId = siteConfig.favicon;

  if (!imageId || !libs.content.exists({ key: imageId })) {
    return { status: 404 };
  }

  const size = libs.utils.getSizeFromPath(req.rawPath || req.path);
  const ttl = siteConfig.ttl || libs.enums.DEFAULT_TTL;
  const cacheKey = `favicon-redirect-${size}-${req.host}`;

  let imageUrl;
  if (req.mode === 'live') {
    const cache = libs.utils.redirectUrlCacheProvider(ttl, imageId);
    imageUrl = cache.get(cacheKey, () => libs.utils.generateImageUrl(imageId, size));
  } else {
    imageUrl = libs.utils.generateImageUrl(imageId, size);
  }

  return {
    status: 301,
    headers: {
      'Location': imageUrl,
      'Cache-Control': `public, max-age=${ttl}`
    }
  };
};
