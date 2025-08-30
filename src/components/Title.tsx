import React from 'react'

const Title = (props:{
    second: string
    first: string
}) => {
  return (
    <h2>{props.first} <span>{props.second}</span></h2>
  )
}

export default Title