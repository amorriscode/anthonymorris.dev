import { parseStringPromise } from 'xml2js'

import { CurrentlyReadingBook } from '../types'

const currentlyReadingApi = async (env: Env) => {
  const { GOODREADS_KEY, GOODREADS_USER_ID } = env

  const readingShelf = await fetch(
    `https://www.goodreads.com/review/list/${GOODREADS_USER_ID}.xml?key=${GOODREADS_KEY}&v=2&shelf=currently-reading&sort=date_read`,
    { headers: { 'User-Agent': 'anthonymorris.dev' } }
  )

  const parsedReadingShelf = await parseStringPromise(await readingShelf.text())
  const currentlyReading: CurrentlyReadingBook[] = (
    parsedReadingShelf?.GoodreadsResponse?.reviews[0]?.review ?? []
  ).map((review: any) => ({
    title: review?.book[0]?.title_without_series[0].split(':')[0],
    author: review?.book[0]?.authors[0]?.author[0]?.name[0],
    startedDate: new Date(review?.started_at[0]).toDateString(),
    goodreadsUrl: review?.book[0]?.link[0],
  }))

  return Response.json(
    { currentlyReading },
    { headers: { 'Cache-Control': 'public, max-age=3600' } }
  )
}

export default currentlyReadingApi
