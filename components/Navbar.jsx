
import { ArrowUpRight, CodeXml } from 'lucide-react'

const Navbar = () => {
    return (
        <header className="w-full border-b border-stone-200 bg-stone-50">
            <nav className="max-w-7xl mx-auto flex items-center justify-between px-3 sm:px-6 lg:px-8 py-4">

                {/* Logo */}
                <a href="#home" className="flex gap-3 items-center">
                    <CodeXml className="text-orange-700" />
                    <span className="text-lg sm:text-xl font-medium text-stone-900">
                        Ameer Hamza
                    </span>
                </a>

                {/* Mobile Menu */}
                <a
                    href="#contact"
                    className="md:hidden flex gap-2 text-orange-700 font-medium items-center"
                >
                    <span>Let's talk</span>
                    <ArrowUpRight />
                </a>

                {/* Desktop Menu */}
                <ul className="hidden md:flex items-center gap-4 lg:gap-6 text-stone-600">
                    <li>
                        <a href="#work">Work</a>
                    </li>
                    <li>
                        <a href="#stack">About & Stack</a>
                    </li>
                    <li>
                        <a
                            href="#contact"
                            className="flex gap-2 text-orange-700 font-medium items-center"
                        >
                            <span>Let's talk</span>
                            <ArrowUpRight />
                        </a>
                    </li>
                </ul>

            </nav>
        </header>
    )
}

export default Navbar
