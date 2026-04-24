import React from 'react'
import Hero from '../Componets/Hero/Hero'
import Popular from '../Componets/Popular/Popular'
import Offers from '../Componets/Offers/Offers'
import NewCollections from '../Componets/NewCollections/NewCollections'
import NewsLatter from '../Componets/NewsLetter/NewsLatter'

function Shop() {
  return (
    <div>
      <Hero/>
      <Popular />
      <Offers />
      <NewCollections />
      <NewsLatter/>
    </div>
  )
}

export default Shop