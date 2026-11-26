import type { Context } from '@deepseek-ai/cordis'

export const name = 'my-agent-hello'

export const inject = ['tools']

export function apply(ctx: Context) {
  ctx.logger.info('[my-agent] plugin loaded!')

  // أداة تجريبية صغيرة: جرّبها داخل dsh بسؤال الوكيل
  // «استخدم أداة hello»
  ctx.tools.register({
    name: 'hello',
    description: 'ترد بتحية قصيرة وتثبت أن الإضافة محمّلة وتعمل.',
    parameters: {
      type: 'object',
      properties: {
        name: { type: 'string', description: 'الاسم الذي تحيّيه' },
      },
    },
    async execute(input: { name?: string }) {
      return `أهلاً ${input.name ?? 'بك'}! إضافة وكيلك تعمل.`
    },
  })
}
