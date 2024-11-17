"use client";
import { Button, Navbar, TextInput } from "flowbite-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AiOutlineSearch } from "react-icons/ai";
import { FaMoon, FaSun } from "react-icons/fa";

const Header = () => {
  const path = usePathname();
  const { theme, setTheme } = useTheme();
  return (
    <Navbar className="border-b-2">
      <Link
        href={"/"}
        className="self-center whitespace-nowrap text-sm sm:text-xl font-semibold dark:text-white"
      >
        KendroBangla
      </Link>
      <form>
        <TextInput
          type="text"
          placeholder="Search..."
          rightIcon={AiOutlineSearch}
          className="hidden lg:inline"
        />
      </form>
      <Button className="w-12 h-10 lg:hidden" color="gray" pill>
        <AiOutlineSearch />
      </Button>
      <div className="flex gap-2 md:order-2">
        <Button
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          className="w-12 h-10 hidden sm:inline"
          color="gray"
          pill
        >
          {theme === "light" ? <FaSun /> : <FaMoon />}
        </Button>
        <Link href={"/sign-in"}>
          <Button gradientDuoTone="purpleToBlue" outline>
            Sign In
          </Button>
        </Link>
        <Navbar.Toggle />
      </div>
      <Navbar.Collapse />
      <Link href={"/about"}>
        <Navbar.Link active={path === "/about"} as="div">
          About
        </Navbar.Link>
      </Link>
      <Link href={"/projects"}>
        <Navbar.Link active={path === "/projects"} as="div">
          Projects
        </Navbar.Link>
      </Link>
      <Link href={"/about"}>
        <Navbar.Link active={path === "/"} as="div">
          Home
        </Navbar.Link>
      </Link>
    </Navbar>
  );
};

export default Header;
