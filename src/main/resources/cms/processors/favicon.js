const libs = {
  portal: require('/lib/xp/portal'),
  content: require('/lib/xp/content'),
  utils: require('/lib/utils')
};

exports.responseProcessor = function (req, res) {
  const siteConfig = libs.portal.getSiteConfig();
  const imageId = siteConfig.favicon;
  const domainName = req.host;
  const mode = req.mode;

  if (!imageId || !libs.content.exists({ key: imageId })) {
    return res;
  }

  const headEnd = res.pageContributions.headEnd;

  if (!headEnd) {
    res.pageContributions.headEnd = [];
  } else if (typeof (headEnd) === 'string') {
    res.pageContributions.headEnd = [headEnd];
  }

  res.pageContributions.headEnd.push(libs.utils.createMetaLinks(siteConfig, domainName, mode));

  return res;
};
