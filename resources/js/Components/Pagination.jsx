import { Link } from '@inertiajs/react';

export default function Pagination({ links }) {
    if (!links || links.length <= 3) return null;

    return (
        <nav className="flex items-center justify-between border-t border-gray-200 px-1 pt-4">
            <div className="flex flex-1 justify-between sm:hidden">
                {links[0].url ? (
                    <Link href={links[0].url} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">Previous</Link>
                ) : (
                    <span className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-400">Previous</span>
                )}
                {links[links.length - 1].url ? (
                    <Link href={links[links.length - 1].url} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">Next</Link>
                ) : (
                    <span className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-400">Next</span>
                )}
            </div>
            <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-center">
                <div className="flex items-center gap-1">
                    {links.map((link, i) => (
                        <div key={i}>
                            {link.url ? (
                                <Link
                                    href={link.url}
                                    className={`inline-flex items-center rounded-lg px-3 py-2 text-sm font-medium transition ${
                                        link.active
                                            ? 'bg-red-500 text-white shadow-sm'
                                            : 'text-gray-700 hover:bg-gray-100'
                                    }`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ) : (
                                <span
                                    className="inline-flex items-center rounded-lg px-3 py-2 text-sm font-medium text-gray-400"
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </nav>
    );
}
