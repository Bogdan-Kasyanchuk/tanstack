import { createFileRoute, notFound } from '@tanstack/react-router'
import type { Movie } from '#/types'

import { createServerFn } from '@tanstack/react-start'

const fetchMovie = createServerFn()
  .validator((movieId: string) => {
    if (!/^\d+$/.test(movieId)) {
      throw notFound()
    }
    return movieId
  })
  .handler(async ({ data: movieId }): Promise<Movie> => {
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${movieId}?api_key=${process.env.TMDB_AUTH_TOKEN}&language=en-US`,
    )

        if (response.status === 404) {
      throw notFound()
    }

    if (!response.ok) {
      throw new Error(`Failed to fetch movie: ${response.statusText}`)
    }
    

    return response.json()
  })

const Movie = () => {
  const { movieId } = Route.useParams()

    const movie = Route.useLoaderData()

  return (
    <div>
      <div>Post ID: {movieId}</div>
      <pre>{JSON.stringify(movie, null, 2)}</pre>
    </div>
  )
}


export const Route = createFileRoute('/fetch-movies/$movieId')({
      loader: ({ params }) => fetchMovie({ data: params.movieId }),
      component: Movie
})
