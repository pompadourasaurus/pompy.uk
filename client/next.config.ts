import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  allowedDevOrigins: ["www.pompy-dev.uk"],
  async redirects() {
    return [
      {
        source: "/",
        destination: "/recipes",
        permanent: false,
      },
      {
        source: "/onlyfans",
        destination: "https://beyondthestreets.org.uk/donate/",
        permanent: false,
        basePath: false,
      },
      {
        source: "/bakeoff",
        destination: "https://justgiving.com/page/pompytition",
        permanent: false,
        basePath: false,
      },
      {
        source: "/yapcraft-jingle-jam",
        destination: "https://donate.tiltify.com/edce329d-a8f0-4027-af9a-fbc5eedd8611",
        permanent: false,
        basePath: false,
      },
      {
        source: "/stc2026",
        destination: "https://tilt.fyi/LttdtC4Os2",
        permanent: false,
        basePath: false,
      },
    ]
  },
}

class ConfigBuilder {
  config: NextConfig

  constructor(config: NextConfig) {
    this.config = config
  }

  apply(withPlugin: (nextConfig: NextConfig) => NextConfig): this {
    this.config = withPlugin(this.config)
    return this
  }

  get(): NextConfig {
    return this.config
  }
}

export default new ConfigBuilder(nextConfig).get()
