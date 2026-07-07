/* Combine conditional classes */
export function classNames(...args) {
    return args.filter(Boolean).join(" ");
}
