import currentlyReadingApi from './currentlyReading'

export interface Env {
  ASSETS: Fetcher
  GOODREADS_KEY: string
  GOODREADS_USER_ID: string
}

declare global {
  type Env = import('./index').Env
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)

    if (url.hostname === 'www.anthonymorris.dev') {
      url.hostname = 'anthonymorris.dev'
      return Response.redirect(url.toString(), 301)
    }

    if (url.pathname === '/api/currentlyReading') {
      return currentlyReadingApi(env)
    }

    return env.ASSETS.fetch(request)
  },
}
