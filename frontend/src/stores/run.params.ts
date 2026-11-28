import {signal} from '@preact/signals-react'
import {GridConfig} from './grid'

export type RunConfig = {
  dt: number
  store_dt: number
  tide_amplitude: number
  tide_phase: number
  zeta0: number
}

type RunParams = RunConfig & GridConfig

export const runParams = signal({} as RunParams)

export function setRunParams({grid_params, run_params}) {
  runParams.value = {...grid_params, ...run_params}
}
