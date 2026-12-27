import { memo, useLayoutEffect, useRef } from 'react'
import { pages } from '../pages/index.js'

// One sheet of parchment. side is 'left', 'right' or 'single'.
function BookPage({ index, side, actions, scrollTop = 0 }) {
  const body = useRef(null)
  useLayoutEffect(() => {
    body.current.scrollTop = scrollTop
  }, [index, scrollTop])
  const { Component } = pages[index]
  return (
    <div className={`page parchment ${side}`}>
      <div className="page-body" ref={body} key={index}>
        <Component {...actions} />
      </div>
      <span className="page-no">{index + 1}</span>
    </div>
  )
}

export default memo(BookPage)
