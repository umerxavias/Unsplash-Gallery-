import { useEffect, useCallback, useRef, useState } from 'react'
// import { useInView } from 'react-intersection-observer'

export const useInfiniteScroll = (loadMore, hasNextPage, isLoading) => {
  const ref = useRef()
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
      },
      { threshold: 0.1, rootMargin: '100px' }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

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
