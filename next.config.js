/* eslint-disable @typescript-eslint/no-var-requires */
const SentryWebpackPlugin = require("@sentry/webpack-plugin")

const {
  NEXT_PUBLIC_SENTRY_DSN: SENTRY_DSN,
  SENTRY_ORG,
  SENTRY_PROJECT,
  SENTRY_AUTH_TOKEN,
  NODE_ENV,
  VERCEL_GIT_COMMIT_SHA,
  NEXT_PUBLIC_SUPABASE_KEY,
  NEXT_PUBLIC_SUPABASE_URL,
  SUPABASE_KEY,
  SUPABASE_URL,
  GA_MEASUREMENT_ID,
} = process.env

process.env.SENTRY_DSN = SENTRY_DSN

// Older deployments used SUPABASE_KEY for the browser's anonymous key.
const browserKey = NEXT_PUBLIC_SUPABASE_KEY || SUPABASE_KEY
if (
  browserKey &&
  browserKey !== "dummy" &&
  browserKey !== "replace-me" &&
  !browserKey.startsWith("sb_publishable_")
) {
  let role
  try {
    role = JSON.parse(
      Buffer.from(browserKey.split(".")[1], "base64url").toString()
    ).role
  } catch {
    role = undefined
  }
  if (role !== "anon")
    throw new Error("Configure a public Supabase key for sharing")
}

const basePath = ""

module.exports = {
  productionBrowserSourceMaps: true,
  env: {
    NEXT_PUBLIC_COMMIT_SHA: VERCEL_GIT_COMMIT_SHA,
    NEXT_PUBLIC_SUPABASE_KEY: browserKey,
    NEXT_PUBLIC_SUPABASE_URL: NEXT_PUBLIC_SUPABASE_URL || SUPABASE_URL,
    GA_MEASUREMENT_ID: GA_MEASUREMENT_ID,
  },
  webpack: (config, options) => {
    if (!options.isServer) {
      config.resolve.alias["@sentry/node"] = "@sentry/browser"
    }

    config.plugins.push(
      new options.webpack.DefinePlugin({
        "process.env.NEXT_IS_SERVER": JSON.stringify(
          options.isServer.toString()
        ),
      })
    )

    if (
      SENTRY_DSN &&
      SENTRY_ORG &&
      SENTRY_PROJECT &&
      SENTRY_AUTH_TOKEN &&
      VERCEL_GIT_COMMIT_SHA &&
      NODE_ENV === "production"
    ) {
      config.plugins.push(
        new SentryWebpackPlugin({
          include: ".next",
          ignore: ["node_modules"],
          stripPrefix: ["webpack://_N_E/"],
          urlPrefix: `~${basePath}/_next`,
          release: VERCEL_GIT_COMMIT_SHA,
          authToken: SENTRY_AUTH_TOKEN,
          org: SENTRY_ORG,
          project: SENTRY_PROJECT,
        })
      )
    }
    return config
  },
  basePath,
}
