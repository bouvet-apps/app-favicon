exports.DEFAULT_TTL = 3600; // 1 hour default if nothing set in siteconfig

exports.DEFAULT_FORMAT = 'png';
exports.DEFAULT_ICON_SIZE = 180; // apple-touch-icon default
exports.SHORTCUT_ICON_SIZE = 64;

// Sizes of images generated:
exports.sizes = [57, 60, 72, 76, 114, 120, 144, 152, 180]; // rel=apple-touch-icon
exports.altSizes = [16, 32, 96, 192]; // rel=icon

exports.imageTypes = {
  'png': 'image/png',
  'jpg': 'image/jpeg',
  'gif': 'image/gif',
  'jpeg': 'image/jpeg',
  'svg': 'image/svg+xml'
};

// Icon size per well-known request path:
exports.pathSizeMap = {
  'favicon.ico': 32,
  'apple-touch-icon.png': exports.DEFAULT_ICON_SIZE,
  'apple-touch-icon-precomposed.png': exports.DEFAULT_ICON_SIZE
};
