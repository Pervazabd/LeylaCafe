
import breakfastImage from "../assets/menu/breakfast.jpg";
import burgerImage from "../assets/burger.avif";
import pastaImage from "../assets/menu/pasta.jpg";
import pizzaImage from "../assets/menu/pizza.jpg";
import saladImage from "../assets/menu/salad.jpg";
import friesImage from "../assets/menu/fries.jpg";
import cappuccinoImage from "../assets/menu/cappuccino.jpg";
import icedLatteImage from "../assets/menu/iced-latte.jpg";
import teaImage from "../assets/menu/tea.jpg";
import lemonadeImage from "../assets/menu/lemonade.jpg";
import milkshakeImage from "../assets/menu/milkshake.jpg";
import cheesecakeImage from "../assets/menu/cheesecake.jpg";
import waffleImage from "../assets/menu/waffle.jpg";
import cakeImage from "../assets/menu/cake.jpg";
import souffleImage from "../assets/menu/souffle.jpg";

export const categories = [
    {
        id: "food",
        name: "Yiyecekler",
        number: "01",
        subcategories: [
            "Tümü",
            "Kahvaltı",
            "Burgerler",
            "Makarnalar",
            "Pizzalar",
            "Salatalar",
            "Atıştırmalıklar",
        ],
    },
    {
        id: "drinks",
        name: "İçecekler",
        number: "02",
        subcategories: [
            "Tümü",
            "Sıcak Kahveler",
            "Soğuk Kahveler",
            "Çaylar",
            "Limonatalar",
            "Milkshake",
            "Meşrubatlar",
        ],
    },
    {
        id: "desserts",
        name: "Tatlılar",
        number: "03",
        subcategories: [
            "Tümü",
            "Cheesecake",
            "Waffle",
            "Pastalar",
            "Sufle",
        ],
    },
];

export const menuItems = [
    {
        id: 1,
        name: "Serpme Kahvaltı",
        category: "food",
        subcategory: "Kahvaltı",
        description:
            "Peynir çeşitleri, zeytin, yumurta, reçel ve taze ekmek.",
        price: 450,
        image: breakfastImage,
        featured: true,
    },
    {
        id: 2,
        name: "Leyla Burger",
        category: "food",
        subcategory: "Burgerler",
        description:
            "Dana köfte, cheddar peyniri, özel sos ve çıtır patates.",
        price: 320,
        image: burgerImage,
        featured: true,
    },
    {
        id: 3,
        name: "Fettuccine Alfredo",
        category: "food",
        subcategory: "Makarnalar",
        description:
            "Kremalı sos, mantar ve parmesan peyniri.",
        price: 280,
        image: pastaImage,
        featured: false,
    },
    {
        id: 4,
        name: "Margherita Pizza",
        category: "food",
        subcategory: "Pizzalar",
        description:
            "Mozzarella, domates sosu ve taze fesleğen.",
        price: 290,
        image: pizzaImage,
        featured: false,
    },
    {
        id: 5,
        name: "Sezar Salata",
        category: "food",
        subcategory: "Salatalar",
        description:
            "Taze yeşillikler, ızgara tavuk ve Sezar sos.",
        price: 240,
        image: saladImage,
        featured: false,
    },
    {
        id: 6,
        name: "Çıtır Patates",
        category: "food",
        subcategory: "Atıştırmalıklar",
        description:
            "Özel baharatlarla hazırlanan çıtır patates.",
        price: 140,
        image: friesImage,
        featured: false,
    },
    {
        id: 7,
        name: "Cappuccino",
        category: "drinks",
        subcategory: "Sıcak Kahveler",
        description:
            "Espresso, sıcak süt ve kadifemsi süt köpüğü.",
        price: 120,
        image: cappuccinoImage,
        featured: true,
    },
    {
        id: 8,
        name: "Iced Latte",
        category: "drinks",
        subcategory: "Soğuk Kahveler",
        description: "Espresso, soğuk süt ve buz.",
        price: 145,
        image: icedLatteImage,
        featured: false,
    },
    {
        id: 9,
        name: "Türk Çayı",
        category: "drinks",
        subcategory: "Çaylar",
        description: "Taze demlenmiş geleneksel Türk çayı.",
        price: 45,
        image: teaImage,
        featured: false,
    },
    {
        id: 10,
        name: "Ev Yapımı Limonata",
        category: "drinks",
        subcategory: "Limonatalar",
        description: "Taze limon ve nane ile hazırlanır.",
        price: 135,
        image: lemonadeImage,
        featured: true,
    },
    {
        id: 11,
        name: "Çikolatalı Milkshake",
        category: "drinks",
        subcategory: "Milkshake",
        description: "Çikolata, süt ve dondurma.",
        price: 165,
        image: milkshakeImage,
        featured: false,
    },
    {
        id: 12,
        name: "San Sebastian",
        category: "desserts",
        subcategory: "Cheesecake",
        description:
            "Yumuşak dokusu ve özel çikolata sosuyla.",
        price: 190,
        image: cheesecakeImage,
        featured: true,
    },
    {
        id: 13,
        name: "Çikolatalı Waffle",
        category: "desserts",
        subcategory: "Waffle",
        description: "Taze meyveler ve özel çikolata sosu.",
        price: 210,
        image: waffleImage,
        featured: false,
    },
    {
        id: 14,
        name: "Çikolatalı Pasta",
        category: "desserts",
        subcategory: "Pastalar",
        description: "Yoğun çikolata ve yumuşak kek.",
        price: 175,
        image: cakeImage,
        featured: false,
    },
    {
        id: 15,
        name: "Çikolatalı Sufle",
        category: "desserts",
        subcategory: "Sufle",
        description: "Sıcak ve akışkan çikolata lezzeti.",
        price: 195,
        image: souffleImage,
        featured: true,
    },
];

export const formatPrice = (price) =>
    new Intl.NumberFormat("tr-TR", {
        style: "currency",
        currency: "TRY",
        maximumFractionDigits: 2,
        minimumFractionDigits: 0,
    }).format(price);
