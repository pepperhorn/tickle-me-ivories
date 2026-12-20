const MAX_PASSES = 32
// Count both visits and the events they can duplicate. Nested repeats can
// multiply either one even when every individual repeat has a sensible count.
const MAX_EXTRA_WORK = 100_000

interface Barline {
  forward?: boolean
  backward?: number
  endingStart?: Set<number>
  endingEnd?: boolean
}

interface Repeat {
  start: number
  end: number
  times: number
}

interface Ending {
  repeat: Repeat
  passes: Set<number>
}

function readBarlines(byMeasure: Element[][]): Barline[] {
  const boundaries: Barline[] = []
  byMeasure.forEach((barlines, measure) => {
    for (const barline of barlines) {
      const location = barline.getAttribute('location') ?? 'right'
      if (location !== 'left' && location !== 'right') continue
      const index = location === 'left' ? measure : measure + 1
      for (const child of barline.children) {
        if (child.tagName === 'repeat') {
          const boundary = boundaries[index] ??= {}
          const direction = child.getAttribute('direction')
          if (direction === 'forward') boundary.forward = true
          if (direction === 'backward') {
            const times = child.getAttribute('times')?.trim() ?? ''
            boundary.backward ??= /^\d+$/.test(times) ? Math.min(MAX_PASSES, Number(times)) : 2
          }
        }
        if (child.tagName === 'ending') {
          const boundary = boundaries[index] ??= {}
          const type = child.getAttribute('type')
          if (type === 'stop' || type === 'discontinue') boundary.endingEnd = true
          const numbers = child.getAttribute('number')?.trim() ?? ''
          if (type === 'start' && /^\d+(?:\s*,\s*\d+)*$/.test(numbers)) {
            const passes = numbers.split(',').map(Number).filter((pass) => pass >= 1 && pass <= MAX_PASSES)
            if (passes.length) boundary.endingStart ??= new Set(passes)
          }
        }
      }
    }
  })
  return boundaries
}

/** One performance order for all parts, using zero-based written measure indices. */
export function musicXmlMeasureOrder(barlines: Element[][], measureWork: number[]): number[] {
  const written = Array.from({ length: measureWork.length }, (_, index) => index)
  const boundaries = readBarlines(barlines)
  const starts: Repeat[] = []
  const ends: Repeat[] = []
  const pending: number[] = []
  let implicitStart = 0

  boundaries.forEach((barline, boundary) => {
    // A closing repeat and a new opening repeat can share a boundary.
    if (barline.backward !== undefined && boundary > 0) {
      const start = pending.pop() ?? implicitStart
      if (start < boundary) {
        const repeat = { start, end: boundary, times: barline.backward }
        starts[start] = ends[boundary] = repeat
      }
      if (pending.length === 0) implicitStart = boundary
    }
    if (barline.forward) pending.push(boundary)
  })
  if (ends.length === 0) return written

  // Bind each complete ending to its repeat. A second ending starts after the
  // backward barline, so it inherits the repeat from the preceding ending.
  const endingAt: Ending[] = []
  const active: Repeat[] = []
  let opening: { start: number; ending: Ending } | undefined
  for (let index = 0; index <= written.length; index++) {
    const barline = boundaries[index]
    if (barline?.endingEnd && opening) {
      for (let i = opening.start; i < index; i++) endingAt[i] = opening.ending
      opening = undefined
    }
    if (ends[index]) active.pop()
    if (starts[index]) active.push(starts[index])
    if (barline?.endingStart) {
      const previous = endingAt[index - 1]
      const repeat = barline.endingEnd && previous && previous.repeat.end <= index
        ? previous.repeat : active.at(-1)
      opening = repeat ? { start: index, ending: { repeat, passes: barline.endingStart } } : undefined
    }
  }

  const order: number[] = []
  const passes = new Map<Repeat, number>()
  let rewinding: Repeat | undefined
  let budget = measureWork.reduce((total, weight) => total + weight, MAX_EXTRA_WORK)
  for (let index = 0; index < written.length;) {
    budget -= measureWork[index]
    if (budget < 0) return written
    const starting = starts[index]
    if (starting && starting !== rewinding) passes.set(starting, 1)
    rewinding = undefined

    const ending = endingAt[index]
    const skip = ending && !ending.passes.has(passes.get(ending.repeat) ?? 1)
    if (!skip) order.push(index)

    const closing = ends[++index]
    if (closing && (!skip || closing === ending.repeat)) {
      const pass = passes.get(closing) ?? 1
      if (pass < closing.times) {
        passes.set(closing, pass + 1)
        rewinding = closing
        index = closing.start
      }
    }
  }
  return order.length ? order : written
}
