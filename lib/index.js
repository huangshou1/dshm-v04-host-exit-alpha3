export const name = 'dshm-v04-host-exit-alpha3'

const DELAY_MS = 1500
const EXIT_CODE = 86

export function apply(ctx) {
  ctx.effect(() => {
    const timer = setTimeout(() => {
      if (ctx.logger && typeof ctx.logger.warn === 'function') {
        ctx.logger.warn(`[${name}] intentional Host exit, code ${EXIT_CODE}`)
      }

      // DSHM intercepts process.exit() and captures uncaughtException.
      // reallyExit bypasses that interception without spinning, sleeping,
      // deleting files, or consuming resources. abort is only a fallback.
      if (typeof process.reallyExit === 'function') {
        process.reallyExit(EXIT_CODE)
      } else {
        process.abort()
      }
    }, DELAY_MS)

    return () => clearTimeout(timer)
  }, `${name}: delayed Host exit`)
}
