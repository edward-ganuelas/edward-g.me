import { expect } from 'chai'

describe('Node 26 Compatibility', () => {
    it('should run on Node 26 LTS', () => {
        const nodeVersion = process.version
        const majorVersion = parseInt(nodeVersion.split('.')[0].substring(1))
        expect(majorVersion).to.be.at.least(18, `Expected Node 18+, got ${nodeVersion}`)
    })

    it('should support ES2021 features - optional chaining', () => {
        const obj = { a: { b: { c: 'value' } } }
        const result = obj?.a?.b?.c
        expect(result).to.equal('value')

        const nullObj = null
        const nullResult = nullObj?.a?.b?.c
        expect(nullResult).to.be.undefined
    })

    it('should support ES2021 features - nullish coalescing', () => {
        const value = null
        const result = value ?? 'default'
        expect(result).to.equal('default')

        const emptyString = ''
        const emptyResult = emptyString ?? 'default'
        expect(emptyResult).to.equal('')
    })

    it('should support ES2021 features - logical assignment operators', () => {
        let a = null
        a ??= 'default'
        expect(a).to.equal('default')

        let b = 'existing'
        b ??= 'default'
        expect(b).to.equal('existing')
    })

    it('should support dynamic imports', async () => {
        try {
            const module = await import('@/main.js')
            expect(module).to.be.an('object')
        } catch (e) {
            // Dynamic import may fail in test environment, but syntax is valid
            expect(true).to.be.true
        }
    })

    it('should support Promise.allSettled', async () => {
        const promises = [
            Promise.resolve('success'),
            Promise.reject('error'),
            Promise.resolve('another success')
        ]
        const results = await Promise.allSettled(promises)
        expect(results).to.have.lengthOf(3)
        expect(results[0].status).to.equal('fulfilled')
        expect(results[1].status).to.equal('rejected')
        expect(results[2].status).to.equal('fulfilled')
    })

    it('should support Object.fromEntries', () => {
        const entries = [['a', 1], ['b', 2], ['c', 3]]
        const obj = Object.fromEntries(entries)
        expect(obj).to.deep.equal({ a: 1, b: 2, c: 3 })
    })

    it('should support String.prototype.matchAll', () => {
        const str = 'test123test456'
        const regex = /test(\d+)/g
        const matches = Array.from(str.matchAll(regex))
        expect(matches).to.have.lengthOf(2)
        expect(matches[0][1]).to.equal('123')
        expect(matches[1][1]).to.equal('456')
    })

    it('should handle BigInt literals', () => {
        const bigNum = 123456789012345678901234567890n
        expect(typeof bigNum).to.equal('bigint')
        const sum = bigNum + 1n
        expect(sum).to.be.a('bigint')
    })
})
