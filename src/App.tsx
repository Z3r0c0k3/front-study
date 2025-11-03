import { Heart, Menu, Search, ShoppingCart, User } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface Product {
    id: number;
    name: string;
    price: number;
    originalPrice?: number;
    image: string;
    category: string;
    badge?: string;
}

export default function ShoppingMallPage() {
    const [cartCount, setCartCount] = useState(0);

    const products: Product[] = [
        {
            id: 1,
            name: "프리미엄 무선 이어폰",
            price: 89000,
            originalPrice: 129000,
            image: "/premium-wireless-earbuds.jpg",
            category: "전자기기",
            badge: "30% OFF",
        },
        {
            id: 2,
            name: "미니멀 백팩",
            price: 65000,
            image: "/minimal-backpack.jpg",
            category: "패션",
            badge: "NEW",
        },
        {
            id: 3,
            name: "스마트 워치",
            price: 199000,
            originalPrice: 249000,
            image: "/smartwatch-lifestyle.png",
            category: "전자기기",
            badge: "20% OFF",
        },
        {
            id: 4,
            name: "디자이너 선글라스",
            price: 120000,
            image: "/designer-sunglasses.png",
            category: "패션",
        },
        {
            id: 5,
            name: "프리미엄 스니커즈",
            price: 159000,
            image: "/premium-sneakers.png",
            category: "신발",
            badge: "BEST",
        },
        {
            id: 6,
            name: "노트북 스탠드",
            price: 45000,
            image: "/laptop-stand.png",
            category: "액세서리",
        },
        {
            id: 7,
            name: "캔버스 토트백",
            price: 38000,
            image: "/canvas-tote-bag.png",
            category: "패션",
        },
        {
            id: 8,
            name: "블루투스 스피커",
            price: 79000,
            originalPrice: 99000,
            image: "/bluetooth-speaker.jpg",
            category: "전자기기",
            badge: "20% OFF",
        },
    ];

    const categories = ["전체", "전자기기", "패션", "신발", "액세서리"];

    const addToCart = () => {
        setCartCount(cartCount + 1);
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
                <div className="container mx-auto px-4">
                    <div className="flex h-16 items-center justify-between">
                        <div className="flex items-center gap-6">
                            <Button
                                variant="ghost"
                                size="icon"
                                className="md:hidden"
                            >
                                <Menu className="h-5 w-5" />
                            </Button>
                            <h1 className="font-bold text-xl tracking-tight">
                                SHOP
                            </h1>
                            <nav className="hidden items-center gap-6 md:flex">
                                <a
                                    href="#"
                                    className="font-medium text-sm transition-colors hover:text-accent"
                                >
                                    신상품
                                </a>
                                <a
                                    href="#"
                                    className="font-medium text-sm transition-colors hover:text-accent"
                                >
                                    베스트
                                </a>
                                <a
                                    href="#"
                                    className="font-medium text-sm transition-colors hover:text-accent"
                                >
                                    세일
                                </a>
                            </nav>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="hidden items-center gap-2 rounded-lg bg-secondary px-4 py-2 md:flex">
                                <Search className="h-4 w-4 text-muted-foreground" />
                                <Input
                                    type="search"
                                    placeholder="상품 검색..."
                                    className="w-48 border-0 bg-transparent p-0 focus-visible:ring-0"
                                />
                            </div>
                            <Button variant="ghost" size="icon">
                                <Heart className="h-5 w-5" />
                            </Button>
                            <Button variant="ghost" size="icon">
                                <User className="h-5 w-5" />
                            </Button>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="relative"
                            >
                                <ShoppingCart className="h-5 w-5" />
                                {cartCount > 0 && (
                                    <span className="-top-1 -right-1 absolute flex h-5 w-5 items-center justify-center rounded-full bg-accent text-accent-foreground text-xs">
                                        {cartCount}
                                    </span>
                                )}
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative h-[500px] overflow-hidden bg-secondary">
                <div className="absolute inset-0">
                    <img
                        src="/modern-fashion-lifestyle.jpg"
                        alt="Hero"
                        className="h-full w-full object-cover opacity-90"
                    />
                </div>
                <div className="container relative mx-auto flex h-full flex-col items-center justify-center px-4 text-center">
                    <h2 className="mb-6 text-balance font-bold text-5xl text-foreground md:text-7xl">
                        새로운 스타일을
                        <br />
                        경험하세요
                    </h2>
                    <p className="mb-8 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
                        프리미엄 제품으로 당신의 일상을 특별하게 만들어보세요
                    </p>
                    <Button size="lg" className="px-8 text-base">
                        지금 쇼핑하기
                    </Button>
                </div>
            </section>

            {/* Categories */}
            <section className="border-b bg-card">
                <div className="container mx-auto px-4 py-6">
                    <div className="scrollbar-hide flex gap-3 overflow-x-auto">
                        {categories.map((category) => (
                            <Button
                                key={category}
                                variant={
                                    category === "전체" ? "default" : "outline"
                                }
                                className="whitespace-nowrap"
                            >
                                {category}
                            </Button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Products Grid */}
            <section className="container mx-auto px-4 py-12">
                <div className="mb-8 flex items-center justify-between">
                    <h3 className="font-bold text-2xl">인기 상품</h3>
                    <Button variant="ghost">전체보기</Button>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {products.map((product) => (
                        <Card
                            key={product.id}
                            className="group overflow-hidden border-border transition-shadow hover:shadow-lg"
                        >
                            <div className="relative aspect-square overflow-hidden bg-secondary">
                                <img
                                    src={product.image || "/placeholder.svg"}
                                    alt={product.name}
                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                                {product.badge && (
                                    <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground">
                                        {product.badge}
                                    </Badge>
                                )}
                                <Button
                                    size="icon"
                                    variant="secondary"
                                    className="absolute top-3 right-3 opacity-0 transition-opacity group-hover:opacity-100"
                                >
                                    <Heart className="h-4 w-4" />
                                </Button>
                            </div>
                            <CardContent className="p-4">
                                <p className="mb-1 text-muted-foreground text-xs">
                                    {product.category}
                                </p>
                                <h4 className="mb-2 text-balance font-medium">
                                    {product.name}
                                </h4>
                                <div className="mb-3 flex items-center gap-2">
                                    <span className="font-bold text-lg">
                                        {product.price.toLocaleString()}원
                                    </span>
                                    {product.originalPrice && (
                                        <span className="text-muted-foreground text-sm line-through">
                                            {product.originalPrice.toLocaleString()}
                                            원
                                        </span>
                                    )}
                                </div>
                                <Button className="w-full" onClick={addToCart}>
                                    장바구니 담기
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Features */}
            <section className="bg-secondary py-16">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                        <div className="text-center">
                            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                <ShoppingCart className="h-6 w-6" />
                            </div>
                            <h4 className="mb-2 font-bold">무료 배송</h4>
                            <p className="text-muted-foreground text-sm">
                                5만원 이상 구매시 무료배송
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                <Heart className="h-6 w-6" />
                            </div>
                            <h4 className="mb-2 font-bold">100% 정품 보장</h4>
                            <p className="text-muted-foreground text-sm">
                                모든 제품 정품 인증
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                <User className="h-6 w-6" />
                            </div>
                            <h4 className="mb-2 font-bold">24/7 고객지원</h4>
                            <p className="text-muted-foreground text-sm">
                                언제든지 문의하세요
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t bg-card py-12">
                <div className="container mx-auto px-4">
                    <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-4">
                        <div>
                            <h5 className="mb-4 font-bold">SHOP</h5>
                            <p className="text-muted-foreground text-sm">
                                프리미엄 라이프스타일 브랜드
                            </p>
                        </div>
                        <div>
                            <h6 className="mb-4 font-semibold">쇼핑</h6>
                            <ul className="space-y-2 text-muted-foreground text-sm">
                                <li>
                                    <a
                                        href="#"
                                        className="transition-colors hover:text-foreground"
                                    >
                                        신상품
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="transition-colors hover:text-foreground"
                                    >
                                        베스트
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="transition-colors hover:text-foreground"
                                    >
                                        세일
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h6 className="mb-4 font-semibold">고객지원</h6>
                            <ul className="space-y-2 text-muted-foreground text-sm">
                                <li>
                                    <a
                                        href="#"
                                        className="transition-colors hover:text-foreground"
                                    >
                                        배송안내
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="transition-colors hover:text-foreground"
                                    >
                                        반품/교환
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="transition-colors hover:text-foreground"
                                    >
                                        FAQ
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h6 className="mb-4 font-semibold">회사정보</h6>
                            <ul className="space-y-2 text-muted-foreground text-sm">
                                <li>
                                    <a
                                        href="#"
                                        className="transition-colors hover:text-foreground"
                                    >
                                        회사소개
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="transition-colors hover:text-foreground"
                                    >
                                        이용약관
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="transition-colors hover:text-foreground"
                                    >
                                        개인정보처리방침
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t pt-8 text-center text-muted-foreground text-sm">
                        <p>© 2025 SHOP. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
