/**
 * Web Audio synthesis for UI sounds: the subset of `@web-kits/audio`'s `defineSound()` renderer
 * (MIT, Raphael Salaja) that the Core patch in `sounds.ts` uses: oscillator and noise sources with
 * pitch sweeps and FM, biquad filters with a frequency envelope, ADSR gain envelopes, delayed
 * layers, and reverb.
 */

type Range = { start: number; end: number }

type OscillatorSource = {
  type: 'sine' | 'triangle' | 'square' | 'sawtooth'
  frequency: number | Range
  detune?: number
  fm?: { ratio: number; depth: number }
}

type NoiseSource = { type: 'noise'; color?: 'white' | 'pink' | 'brown' }

type Filter = {
  type: BiquadFilterType
  frequency: number
  resonance?: number
  gain?: number
  envelope?: { attack?: number; peak: number; decay: number }
}

type Envelope = { attack?: number; decay: number; sustain?: number; release?: number }

type Effect = { type: 'reverb'; decay?: number; mix?: number; preDelay?: number; damping?: number; roomSize?: number }

export type SoundLayer = {
  source: OscillatorSource | NoiseSource
  filter?: Filter
  envelope?: Envelope
  gain?: number
  delay?: number
  effects?: Effect[]
}

export type SoundDefinition = SoundLayer | { layers: SoundLayer[]; effects?: Effect[] }

const SILENCE = 0.0001

let ctx: AudioContext | null = null

function getContext() {
  if (!ctx || ctx.state === 'closed') ctx = new AudioContext()
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

function createReverb(ctx: AudioContext, effect: Effect) {
  let { decay = 0.5, mix = 0.3, preDelay = 0, damping = 0, roomSize = 1 } = effect
  let input = ctx.createGain()
  let output = ctx.createGain()
  let dry = ctx.createGain()
  dry.gain.value = 1 - mix
  input.connect(dry)
  dry.connect(output)
  let wet = ctx.createGain()
  wet.gain.value = mix
  input.connect(wet)

  let length = Math.ceil(ctx.sampleRate * decay * roomSize)
  let buffer = ctx.createBuffer(2, length, ctx.sampleRate)
  for (let ch = 0; ch < 2; ch++) {
    let data = buffer.getChannelData(ch)
    for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.28))
    if (damping > 0) {
      let coeff = Math.min(damping, 0.99)
      let prev = 0
      for (let i = 0; i < length; i++) {
        prev = data[i]! * (1 - coeff) + prev * coeff
        data[i] = prev
      }
    }
  }
  let convolver = ctx.createConvolver()
  convolver.buffer = buffer
  if (preDelay > 0) {
    let preDelayNode = ctx.createDelay(Math.max(preDelay + 0.01, 1))
    preDelayNode.delayTime.value = preDelay
    wet.connect(preDelayNode)
    preDelayNode.connect(convolver)
  } else {
    wet.connect(convolver)
  }
  convolver.connect(output)
  return { input, output }
}

function createEffectsChain(ctx: AudioContext, effects: Effect[], destination: AudioNode) {
  if (effects.length === 0) return destination
  let nodes = effects.map((effect) => createReverb(ctx, effect))
  for (let i = 0; i < nodes.length - 1; i++) nodes[i]!.output.connect(nodes[i + 1]!.input)
  nodes[nodes.length - 1]!.output.connect(destination)
  return nodes[0]!.input
}

function fillNoise(data: Float32Array, color: NoiseSource['color']) {
  if (color === 'pink') {
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0
    for (let i = 0; i < data.length; i++) {
      let white = Math.random() * 2 - 1
      b0 = 0.99886 * b0 + white * 0.0555179
      b1 = 0.99332 * b1 + white * 0.0750759
      b2 = 0.969 * b2 + white * 0.153852
      b3 = 0.8665 * b3 + white * 0.3104856
      b4 = 0.55 * b4 + white * 0.5329522
      b5 = -0.7616 * b5 - white * 0.016898
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11
      b6 = white * 0.115926
    }
  } else if (color === 'brown') {
    let last = 0
    for (let i = 0; i < data.length; i++) {
      last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02
      data[i] = last * 3.5
    }
  } else {
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  }
}

function buildSource(ctx: AudioContext, src: SoundLayer['source'], t: number, duration: number): AudioScheduledSourceNode {
  if (src.type === 'noise') {
    let buffer = ctx.createBuffer(1, ctx.sampleRate * (duration + 0.1), ctx.sampleRate)
    fillNoise(buffer.getChannelData(0), src.color)
    let node = ctx.createBufferSource()
    node.buffer = buffer
    node.start(t)
    node.stop(t + duration + 0.1)
    return node
  }

  let osc = ctx.createOscillator()
  osc.type = src.type
  let carrier = typeof src.frequency === 'number' ? src.frequency : src.frequency.start
  osc.frequency.setValueAtTime(carrier, t)
  if (typeof src.frequency !== 'number') {
    osc.frequency.exponentialRampToValueAtTime(Math.max(src.frequency.end, 1), t + duration)
  }
  if (src.detune) osc.detune.value = src.detune
  osc.start(t)
  osc.stop(t + duration + 0.1)
  if (src.fm) {
    let modulator = ctx.createOscillator()
    modulator.type = 'sine'
    modulator.frequency.value = carrier * src.fm.ratio
    let depth = ctx.createGain()
    depth.gain.value = src.fm.depth
    modulator.connect(depth)
    depth.connect(osc.frequency)
    modulator.start(t)
    modulator.stop(t + duration + 0.1)
  }
  return osc
}

function buildFilter(ctx: AudioContext, filter: Filter, t: number) {
  let node = ctx.createBiquadFilter()
  node.type = filter.type
  node.frequency.setValueAtTime(filter.frequency, t)
  node.Q.value = filter.resonance ?? 1
  if (filter.gain !== undefined) node.gain.value = filter.gain
  if (filter.envelope) {
    let attackEnd = t + (filter.envelope.attack ?? 0)
    node.frequency.linearRampToValueAtTime(filter.envelope.peak, attackEnd)
    node.frequency.exponentialRampToValueAtTime(Math.max(filter.frequency, 1), attackEnd + filter.envelope.decay)
  }
  return node
}

function buildEnvelope(ctx: AudioContext, envelope: Envelope | undefined, gain: number, t: number) {
  let node = ctx.createGain()
  if (!envelope) {
    node.gain.setValueAtTime(gain, t)
    node.gain.setTargetAtTime(SILENCE, t, 0.15)
    return { node, duration: 0.5 }
  }
  let { attack = 0, decay, sustain = 0, release = 0 } = envelope
  node.gain.setValueAtTime(SILENCE, t)
  if (attack > 0) node.gain.linearRampToValueAtTime(gain, t + attack)
  else node.gain.setValueAtTime(gain, t)
  if (sustain > 0) {
    node.gain.setTargetAtTime(Math.max(sustain * gain, SILENCE), t + attack, decay / 3)
    if (release > 0) node.gain.setTargetAtTime(SILENCE, t + attack + decay, release / 3)
  } else {
    node.gain.setTargetAtTime(SILENCE, t + attack, decay / 3)
  }
  return { node, duration: attack + decay + release }
}

/** Plays `definition` once through the shared `AudioContext`. */
export function playSound(definition: SoundDefinition) {
  let ctx = getContext()
  let { layers, effects = [] } = 'layers' in definition ? definition : { layers: [definition], effects: [] }
  let chain = createEffectsChain(ctx, effects, ctx.destination)
  let t0 = ctx.currentTime

  for (let layer of layers) {
    let start = t0 + (layer.delay ?? 0)
    let envelope = buildEnvelope(ctx, layer.envelope, layer.gain ?? 0.5, start)
    let source = buildSource(ctx, layer.source, start, envelope.duration)
    let nodes: AudioNode[] = [source, envelope.node]
    let tail: AudioNode = source
    if (layer.filter) {
      let filter = buildFilter(ctx, layer.filter, start)
      tail.connect(filter)
      tail = filter
      nodes.push(filter)
    }
    tail.connect(envelope.node)
    let cursor: AudioNode = envelope.node
    if (layer.effects?.length) {
      let fx = layer.effects.map((effect) => createReverb(ctx, effect))
      for (let i = 0; i < fx.length - 1; i++) fx[i]!.output.connect(fx[i + 1]!.input)
      cursor.connect(fx[0]!.input)
      cursor = fx[fx.length - 1]!.output
    }
    cursor.connect(chain)
    source.onended = () => {
      for (let node of nodes) node.disconnect()
    }
  }
}
