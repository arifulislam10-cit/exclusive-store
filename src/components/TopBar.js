import Link from "next/link";
import { ChevronDown } from "lucide-react";

export default function TopBar() {
  return (
    <div className="bg-black text-white">
      <div className="relative mx-auto flex max-w-[1170px] items-center justify-center px-4 py-3 text-sm">
        <p className="text-center">
          Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!{" "}
          <Link href="/products" className="ml-2 font-semibold underline">
            ShopNow
          </Link>
        </p>
        <button className="absolute right-4 hidden items-center gap-1 md:flex">
          English <ChevronDown size={16} />
        </button>
      </div>
    </div>
  );
}