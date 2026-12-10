const libs = {
  portal: require('/lib/xp/portal'),
  cache: require('/lib/cache'),
  enums: require('/lib/enums')
};

// Each provider instance holds one cache, rebuilt when the resolved TTL or image changes.
const createCacheProvider = () => {
  let holder = null;
  return (ttl, imageId) => {
    const resolvedTtl = ttl || libs.enums.DEFAULT_TTL;
    if (!holder || holder.ttl !== resolvedTtl || holder.imageId !== imageId) {
      holder = {
        ttl: resolvedTtl,
        imageId: imageId,
        cache: libs.cache.newCache({
          size: 100,
          expire: resolvedTtl
        })
      };
    }
    return holder.cache;
  };
};
exports.redirectUrlCacheProvider = createCacheProvider();

const sizePattern = /apple-touch-icon-(\d+)x\d+/;
exports.getSizeFromPath = (path) => {
  const match = path.match(sizePattern);
  if (match) {
    return parseInt(match[1], 10);
  }
  const filename = path.split('/').pop();
  return libs.enums.pathSizeMap[filename] || libs.enums.DEFAULT_ICON_SIZE;
};

exports.generateImageUrl = (imageId, size, format) => {
  return libs.portal.imageUrl({
    id: imageId,
    scale: `square(${size})`,
    format: format || libs.enums.DEFAULT_FORMAT,
    type: 'absolute'
  });
};

const createMetaLink = (size, siteConfig, rel, type) => {
  const format = (type || libs.enums.DEFAULT_FORMAT).toLowerCase();
  const imageUrl = exports.generateImageUrl(siteConfig.favicon, size, format);
  const mimeType = libs.enums.imageTypes[format];
  const typeStr = mimeType ? 'type="' + mimeType + '"' : '';
  const sizes = 'sizes="' + size + 'x' + size + '" ';
  return '<link rel="' + (rel || 'icon') + '" ' + sizes + 'href="' + imageUrl + '" ' + typeStr + '>';
};

const iconLink = (siteConfig) => {
  return [createMetaLink(libs.enums.SHORTCUT_ICON_SIZE, siteConfig, 'shortcut icon', 'png')]
    .concat(libs.enums.sizes.map((size) => createMetaLink(size, siteConfig, 'apple-touch-icon')))
    .concat(libs.enums.altSizes.map((size) => createMetaLink(size, siteConfig, 'icon', 'png')))
    .join('\n');
};

const metaLinksCacheProvider = createCacheProvider();

exports.createMetaLinks = (siteConfig, domainName, mode) => {
  const cache = metaLinksCacheProvider(siteConfig.ttl, siteConfig.favicon);

  if (mode === "live") {
    return cache.get('favicon-image-generator-cache-' + domainName, () => iconLink(siteConfig));
  } else {
    return iconLink(siteConfig);
  }
};
