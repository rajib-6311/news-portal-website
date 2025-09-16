import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../ui/navigation-menu";
import { Switch } from "../ui/switch";
import { Button } from "../ui/button";
import { AiOutlineMenu } from "react-icons/ai";

const Navbar = () => {
  return (
    <div>
      <header className="py-4 shadow-md">
        <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <div>
            <Link href="/" className="text-xl font-bold">
              Daily News
            </Link>
          </div>

          {/* Desktop Menu */}
          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList>
              {/* News */}
              <NavigationMenuItem>
                <Link href="/news">
                  <NavigationMenuLink className="hover:text-red-500">
                    News
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>

              {/* Services with dropdown */}
              <NavigationMenuItem>
                <NavigationMenuTrigger>Services</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid gap-2 p-4 w-48">
                    <li>
                      <Link href="/services/all" >
                        <NavigationMenuLink className="hover:text-red-500">All</NavigationMenuLink>
                      </Link>
                    </li>
                    <li>
                      <Link href="/services/web" >
                        <NavigationMenuLink className="hover:text-red-500">Development</NavigationMenuLink>
                      </Link>
                    </li>
                    <li>
                      <Link href="/services/graph">
                        <NavigationMenuLink className="hover:text-red-500">Graph</NavigationMenuLink>
                      </Link>
                    </li>
                    <li>
                      <Link href="/services/frontend">
                        <NavigationMenuLink className="hover:text-red-500">Frontend</NavigationMenuLink>
                      </Link>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* About */}
              <NavigationMenuItem>
                <Link href="/about">
                  <NavigationMenuLink className="hover:text-red-500">About</NavigationMenuLink>
                </Link>
              </NavigationMenuItem>

              {/* Contact */}
              <NavigationMenuItem>
                <Link href="/contact">
                  <NavigationMenuLink className="hover:text-red-500">Contact</NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center">
                <span className="mr-2">Dark Mode</span>
                <Switch/>
            </div>
            <Button variant="default">Button</Button>
          </div>

          <div className="lg:hidden">
            <Button variant='outline'><AiOutlineMenu size={24}/></Button>
          </div>
        </nav>
      </header>
    </div>
  );
};

export default Navbar;
