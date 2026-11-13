const { withPlaiceholder } = require('@plaiceholder/next')

module.exports = withPlaiceholder({
  output: 'export',
  trailingSlash: false,
  images: { unoptimized: true },
})
