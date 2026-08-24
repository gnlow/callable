export const callable =
<T extends Object>
(o: T) => {
    const fn = function () {}
    Object.defineProperties(
        fn,
        Object.getOwnPropertyDescriptors(o),
    )
    Object.setPrototypeOf(fn, o.constructor.prototype)
    return fn as unknown as T
}
