const MAX_PASSES = 32
// Count both visits and the events they can duplicate. Nested repeats can
// multiply either one even when every individual repeat has a sensible count.
const MAX_EXTRA_WORK = 100_000

interface Barline {
  forward?: boolean
  backward?: number | null // null: a backward repeat with no usable explicit count
  endingStart?: Set<number>
  endingEnd?: boolean
}

interface Repeat {
  start: number
  firstClose: number
  times: number | null
  inferredTimes: number
}

interface Ending {
  start: number
  end: number
  passes: Set<number>
  repeat?: Repeat
}

interface BoundEnding {
  end: number
  repeat: Repeat
  passes: Set<number>
  unplayedPasses: Set<number>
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
          if (direction === 'backward' && boundary.backward === undefined) {
            const times = child.getAttribute('times')?.trim() ?? ''
            boundary.backward = /^\d+$/.test(times) ? Math.min(MAX_PASSES, Number(times)) : null
          }
        }
        if (child.tagName === 'ending') {
          const boundary = boundaries[index] ??= {}
          const type = child.getAttribute('type')
          if (type === 'stop' || type === 'discontinue') boundary.endingEnd = true
          const numbers = child.getAttribute('number')?.trim() ?? ''
          if (type === 'start' && /^\d+(?:\s*,\s*\d+)*$/.test(numbers)) {
            // Keep out-of-range labels detectable as unreachable without raising the cap.
            const passes = numbers.split(',').map((pass) => Math.min(MAX_PASSES + 1, Number(pass)))
              .filter((pass) => pass >= 1)
            if (passes.length) boundary.endingStart ??= new Set(passes)
          }
        }
      }
    }
  })
  return boundaries
}

function readEndings(boundaries: Barline[]): Ending[] {
  const endings: Ending[] = []
  let opening: { start: number; passes: Set<number> } | undefined
  boundaries.forEach((barline, boundary) => {
    if (barline.endingEnd && opening) {
      endings[opening.start] = { ...opening, end: boundary }
      opening = undefined
    }
    if (barline.endingStart) opening = { start: boundary, passes: barline.endingStart }
  })
  return endings
}

/** One performance order for all parts, using zero-based written measure indices. */
export function musicXmlMeasureOrder(barlines: Element[][], measureWork: number[]): number[] {
  const written = Array.from({ length: measureWork.length }, (_, index) => index)
  const boundaries = readBarlines(barlines)
  const endings = readEndings(boundaries)
  const starts: Repeat[] = []
  const ends: Repeat[] = []
  const pending: number[] = []
  let implicitStart = 0
  let currentEnding: Ending | undefined

  boundaries.forEach((barline, boundary) => {
    const ending = currentEnding?.end === boundary ? currentEnding : undefined
    // A closing repeat and a new opening repeat can share a boundary.
    if (barline.backward !== undefined && boundary > 0) {
      const pendingStart = pending.at(-1)
      if (ending?.repeat && (pendingStart === undefined || pendingStart < ending.start)) {
        // A later ending closes the same repeat. Leave any enclosing forward
        // repeat on the stack, unless a repeat actually starts in this ending.
        ending.repeat.times ??= barline.backward
        ends[boundary] = ending.repeat
      } else {
        const start = pending.pop() ?? implicitStart
        if (start < boundary) {
          const repeat = { start, firstClose: boundary, times: barline.backward, inferredTimes: 2 }
          starts[start] = ends[boundary] = repeat
          if (ending) ending.repeat = repeat
        }
      }
      if (pending.length === 0) implicitStart = boundary
    }
    const nextEnding = endings[boundary]
    if (nextEnding && ending?.repeat && !barline.forward) nextEnding.repeat = ending.repeat
    if (nextEnding || ending) currentEnding = nextEnding
    if (barline.forward) pending.push(boundary)
  })
  if (ends.length === 0) return written

  // Bind complete spans to their repeat. Endings without a closing repeat of
  // their own can belong to an enclosing repeat or continue the preceding span.
  const endingAt: BoundEnding[] = []
  const boundEndings: BoundEnding[] = []
  const active: Repeat[] = []
  let previous: Ending | undefined
  for (const index of written) {
    if (ends[index]?.firstClose === index) active.pop()
    if (starts[index]) active.push(starts[index])
    const ending = endings[index]
    if (!ending) continue
    const preceding = previous?.end === index && !boundaries[index]?.forward ? previous.repeat : undefined
    const repeat = ending.repeat ?? (preceding && preceding.firstClose <= index ? preceding : active.at(-1))
    previous = ending
    if (repeat) {
      ending.repeat = repeat
      const { end, passes } = ending
      repeat.inferredTimes = Math.min(MAX_PASSES, Math.max(repeat.inferredTimes, ...passes))
      const bound = { end, repeat, passes, unplayedPasses: new Set(passes) }
      boundEndings.push(bound)
      for (let i = index; i < end; i++) endingAt[i] = bound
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
    const endingPass = ending ? passes.get(ending.repeat) ?? 1 : 1
    const skip = ending && !ending.passes.has(endingPass)
    if (!skip) {
      order.push(index)
      if (ending?.end === index + 1) ending.unplayedPasses.delete(endingPass)
    }

    const closing = ends[++index]
    if (closing && !skip) {
      const pass = passes.get(closing) ?? 1
      if (pass < (closing.times ?? closing.inferredTimes)) {
        passes.set(closing, pass + 1)
        rewinding = closing
        index = closing.start
      }
    }
  }
  return order.length && boundEndings.every((ending) => ending.unplayedPasses.size === 0) ? order : written
}
