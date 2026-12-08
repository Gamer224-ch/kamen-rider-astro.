export function sitePath(value: string): string {
    if (!value.startsWith('/') || value.startsWith('//')) {
        return value;
    }

    const raw = import.meta.env.BASE_URL;
    const base = raw.endsWith('/') ? raw.slice(0, -1) : raw;

    if (base && (value === base || value.startsWith(base + '/'))) {
        return value;
    }

    return base + value;
}