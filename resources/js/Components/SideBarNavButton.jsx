import { Icon } from '@iconify/react';
import { Link } from '@inertiajs/react';

export default function SideBarNavButton({ icon, name, href }) {
    return (
        <Link href={href}>
            <li
                href={href}
                className="my-2 flex items-center gap-2 rounded-lg border-transparent p-2 transition-colors duration-300 hover:border hover:border-slate-600 hover:bg-slate-800"
            >
                <Icon className="size-6" icon={icon} />
                <p>{name}</p>
            </li>
        </Link>
    );
}
