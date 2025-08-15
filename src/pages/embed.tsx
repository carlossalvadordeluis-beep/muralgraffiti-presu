import React from 'react'
import Head from 'next/head'
import dynamic from 'next/dynamic'
const PresupuestoApp = dynamic(()=> import('../components/PresupuestoApp'), { ssr:false })

export default function Embed(){
  return (
    <>
      <Head>
        <title>Presupuesto instantáneo — MuralGraffiti</title>
        <meta name="robots" content="noindex, nofollow"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
      </Head>
      <div className="tw-min-h-screen tw-bg-slate-50 tw-py-6">
        <PresupuestoApp/>
      </div>
    </>
  )
}
