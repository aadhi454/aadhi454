import {geometry} from './shape.mjs'
import {raster} from './raster.mjs'
import {writeFileSync} from 'node:fs'
const S=2100,rgb=Buffer.alloc(4*S*S)
raster(geometry(),S,rgb)
writeFileSync('/tmp/aadhi.rgba',rgb)
