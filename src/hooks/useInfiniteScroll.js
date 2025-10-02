import { useEffect, useCallback } from 'react'
import { useInView } from 'react-intersection-observer'

export const useInfiniteScroll = (loadMore, hasNextPage, isLoading) => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    rootMargin: '100px'
  })

  const handleLoadMore = useCallback(() => {
    if (inView && hasNextPage && !isLoading) {
      loadMore()
    }
  }, [inView, hasNextPage, isLoading, loadMore])

  useEffect(() => {
    handleLoadMore()
  }, [handleLoadMore])

  return { ref, inView }
}
